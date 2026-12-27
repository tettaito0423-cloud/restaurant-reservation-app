'use client';

import styles from './Modal.module.css';
import { useState, useEffect } from 'react';
import ReservationTextField from "./fields/ReservationTextField";
import ReservationNumberField from "./fields/ReservationNumberField";
import ReservationDateField from "./fields/ReservationDateField";
import MealSchedule from './mealSchedule/MealSchedule';
import { Reservation } from '../page';
import { CourseType } from '@prisma/client';

type Props = {
    date: string;
    mode: "create" | "detail";
    reservation?: Reservation;
    onClose: ()=> void;
};

export type DinnerSlot = {
    date: string,
    dinner: {
        courseType?: CourseType,
        dinnerSlotId?: number | null,
    },
}
export type BreakfastSlot = {
    date: string,
    breakfast: {
        breakfastSlotId: number | null,
    },
}
export type MealSlot = {
    date: string,
    dinner: {
        courseType?: CourseType,
        dinnerSlotId?:number | null,
    },
    breakfast: {
        breakfastId: number | null,
    },
}


export default function ReservationModal({
    mode,
    date,
    reservation,
    onClose,
 }:Props){
    const [roomNumber, setRoomNumber] = useState(reservation?.roomNumber ?? "");
    const [adultCount, setAdultCount] = useState(reservation?.adultCount ?? 0);
    const [childMealCount, setChildMealCount] = useState(reservation?.childMealCount ?? 0);
    const [childNoMealCount, setChildNoMealCount] = useState(reservation?.childNoMealCount ?? 0);
    const [checkin, setChekin] = useState(reservation?.checkin ?? date);
    const [checkout, setCheckout] = useState(reservation?.checkout ?? `${new Date(date).getFullYear()}-${new Date(date).getMonth() + 1}-${new Date(date).getDate() + 1}`);
    const [dietaryRestrictions, setDietaryRestrictions] = useState(reservation?.dietaryRestrictions ?? "");
    const [comment, setComment] = useState(reservation?.comment ?? "");
    const [selectedDinnerSlots, setSelectedDinnerSlots] = useState<DinnerSlot[]>([]);
    const [selectedBreakfastSlots, setSelectedBreakfastSlots] = useState<BreakfastSlot[]>([])


    const handleSave = async ()=>{
        await fetch('/api/users',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                roomNumber: (roomNumber),
                adultCount: Number(adultCount),
                childMealCount: Number(childMealCount),
                childNoMealCount: Number(childNoMealCount),
                checkin: new Date(checkin),
                checkout: new Date(checkout),
                dietaryRestrictions: (dietaryRestrictions),
                comment: (comment),
            }),
        });
        onClose();
    };


    
    return(
    <div className={styles.modalOverlay}>
        <div className={styles.modal}>

            
            <div>
                <label>予約登録</label>
                <button
                    style = {{}}
                    onClick={()=>{
                        onClose();
                    }}>
                    X
                </button>
            </div>


            <div>
                <div>
                    <label>宿泊情報</label>
                </div>
                <ReservationTextField
                    mode = {mode}
                    label = "部屋番号"
                    value = {roomNumber}
                    onChange = {(value) => setRoomNumber(value)}
                />
                <div>
                    <div>
                        <ReservationDateField
                            mode = {mode}
                            label = "チェックイン"
                            value = {checkin}
                            onChange = {(value) => setChekin(value)}
                        />
                    </div>
                    <div>
                        <ReservationDateField
                            mode = {mode}
                            label = "チェックアウト"
                            value = {checkout}
                            onChange = {(value) => setCheckout(value)}
                        />
                    </div>
                </div>
            </div>


            <div>
                <div>
                    <label>
                        人数・プラン
                    </label>
                </div>
                <ReservationNumberField
                    mode = {mode}
                    label = "大人"
                    value = {adultCount}
                    onChange = {(value) => setAdultCount(value)}
                />
                <ReservationNumberField
                    mode = {mode}
                    label = "子供（食事あり）"
                    value = {childMealCount}
                    onChange = {(value) => setChildMealCount(value)}
                />
                <ReservationNumberField
                    mode = {mode}
                    label = "子供（食事なし）"
                    value = {childNoMealCount}
                    onChange = {(value) => setChildNoMealCount(value)}
                />
            </div>
            
            
            <div>
                <ReservationTextField
                    mode = {mode}
                    label = "食事制限"
                    value = {dietaryRestrictions}
                    onChange = {(value) => setDietaryRestrictions(value)}
                />
                <ReservationTextField
                    mode = {mode}
                    label = "コメント"
                    value = {comment}
                    onChange = {(value) => setComment(value)}
                />
            </div>

            <div>
                <MealSchedule
                    mode = {mode}
                    date = {date}
                    checkin = {checkin}
                    checkout = {checkout}
                    label = "食事"
                    stays = {reservation?.stays}
                    selectedDinnerSlots={selectedDinnerSlots}
                    setSelectedDinnerSlots = {setSelectedDinnerSlots}
                    selectedBreakfastSlots={selectedBreakfastSlots}
                    setSelectedBreakfastSlots = {setSelectedBreakfastSlots}

                />
            </div>
            <footer>
                <button onClick={handleSave}>
                    登録
                </button>
            </footer>
        </div>
    </div>
    );
}