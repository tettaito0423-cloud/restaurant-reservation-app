import { useState, useEffect } from 'react';
import {fetchSchedule, MealData} from '../../../../../../../lib/getTimetable'
import DateSelecter from './DateSelecter';
import DinnerSelecter from './DinnerSelecter';
import BreakfastSelecter from './BreakfastSelecter'
import { Stays } from '../../page';
import { DinnerSlot } from '../ReservationModal';
import { BreakfastSlot } from '../ReservationModal';

type Props = {
    mode: "create" | "detail";
    date: string;
    checkin: string;
    checkout: string;
    label: string;
    stays?: Stays[];
    selectedDinnerSlots: DinnerSlot[];
    setSelectedDinnerSlots: React.Dispatch<
        React.SetStateAction<DinnerSlot[]>
    >;
    selectedBreakfastSlots: BreakfastSlot[];
    setSelectedBreakfastSlots: React.Dispatch<
        React.SetStateAction<BreakfastSlot[]>
    >;
};


type CourseType = "FULL" | "HALF";


export default function MealSchedule({
    mode,
    date,
    checkin,
    checkout,
    label,
    stays,
    selectedDinnerSlots,
    setSelectedDinnerSlots,
    selectedBreakfastSlots,
    setSelectedBreakfastSlots,
}: Props) {
    const [courseType, setCourseType] = useState<CourseType>("FULL");


    {/**checkinとcheckoutから宿泊日全てを取得する処理 */}
    const [dates, setDates] = useState<string[]>([]);
    const [selectedDate, setSelectedDate] = useState<string>(date);
    const getDays = () => {
        const start = new Date(checkin);
        const end = new Date(checkout);
        const numberOfDays = Math.floor(
            Number(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
        );
        const dayArr: string[] = [];
        for (let i = 0; i < numberOfDays; i++) {
            const day = new Date(start)
            day.setDate(start.getDate() + i)
            const fixedDay = new Intl.DateTimeFormat("ja-JP", {
                timeZone: "Asia/Tokyo",
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            }).format(day).replace(/\//g, "-").replace(" ", "T");
            dayArr.push(`${new Date(fixedDay).getFullYear()}/${new Date(fixedDay).getMonth() + 1}/${new Date(fixedDay).getDate()}`)
        }
        setDates(dayArr);
        setSelectedDate(dayArr[0]);
    };

    {/**APIからタイムテーブルデータを取得 */}
    const [mealData, setMealData] = useState<MealData[]>([]);
    const getSchedule = async () => {
        const fromTo = [checkin, checkout]
        const schedule = await fetchSchedule(fromTo);
        console.log("schedule", schedule)
        setMealData(schedule);
    };



    const saveDinnerSlot = (date: string ,courseType: CourseType, dinnerSlotId: number | null) => {
        setSelectedDinnerSlots((prev) => [
            ...prev.filter((selectedDinnerSlot) =>
                selectedDinnerSlot.date !== date
            ),{
                date: date,
                dinner: {
                    courseType: courseType,
                    dinnerSlotId: dinnerSlotId,
                },
            },
        ]);
    }

    const saveBreakfastSlot = (date: string, breakfastSlotId: number | null) => {
        setSelectedBreakfastSlots((prev) => [
            ...prev.filter((selectedBreakfastSlot) =>
                selectedBreakfastSlot.date !== date
            ),{
                date: date,
                breakfast: {
                    breakfastSlotId: breakfastSlotId,
                },
            },
        ]);
    }

    

    useEffect(() => {
        if(!checkout)return;
        getSchedule()
        getDays()
    }, [checkin, checkout]);


    return(
        <div>
            <label>{label}</label>
            <DateSelecter
                mode = {mode}
                dates = {dates}
                stays = {stays}
                selectedDate = {selectedDate}
                onChangeSelectedDate = {(value) => setSelectedDate(value)}
            />
            <DinnerSelecter
                mode = {mode}
                stays = {stays}
                courseType = {courseType}
                mealData = {mealData}
                selectedDate = {selectedDate}
                selectedDinnerSlots = {selectedDinnerSlots}
                onChangeCourseType = {(value) => setCourseType(value)}
                saveDinnerSlot = {saveDinnerSlot}
            />
            <BreakfastSelecter
                mode = {mode}
                stays = {stays}
                selectedDate = {selectedDate}
                mealData = {mealData}
            />
        </div>
    )
}