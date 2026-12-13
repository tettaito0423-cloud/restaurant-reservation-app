import { useState, useEffect } from 'react';
import {fetchSchedule, DinnerSlot} from '../../../../../../../lib/getTimetable'
import DateSelecter from './DateSelecter';
import DinnerSelecter from './DinnerSelecter';
import { Stays } from '../../page';
import { MealSlot } from '../ReservationModal';

type Props = {
    mode: "create" | "detail";
    date: string;
    checkin: string;
    checkout: string;
    label: string;
    stays?: Stays[];
    selectedMealSlots: MealSlot[];
    setSelectedMealSlots: React.Dispatch<
        React.SetStateAction<MealSlot[]>
    >;
};

type DinnerSlotData = {
    date: string;
    dinnerSlots: DinnerSlot[];
}

type CourseType = "FULL" | "HALF";


export default function MealSchedule({
    mode,
    date,
    checkin,
    checkout,
    label,
    stays,
    selectedMealSlots,
    setSelectedMealSlots,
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
    const [dinnerSlotData, setDinnerSlotData] = useState<DinnerSlotData[]>([]);
    const getSchedule = async () => {
        const fromTo = [checkin, checkout]
        const schedule = await fetchSchedule(fromTo);
        const result = Object.groupBy(
            schedule,
            (element) => (
                `${String(new Date(element.dinnerStartAt).getFullYear())}/${String(new Date(element.dinnerStartAt).getMonth() + 1)}/${String(new Date(element.dinnerStartAt).getDate())}`
            )
        ); 
        const item = Object.entries(result).map(([key, value]) => ({
            date: key,
            dinnerSlots: value ?? []
        }));
        setDinnerSlotData(item);
    };



    const saveDinnerSlot = (date: string ,courseType: string, dinnerSlotId: number | null, breakfastSlotId: number | null) => {
        setSelectedMealSlots((prev) => [
            ...prev.filter((selectedMealSlot) =>
                selectedMealSlot.date !== date
            ),{
                date: date,
                dinner: {
                    courseType: courseType,
                    dinnerSlotId: dinnerSlotId,
                },
                breakfast: {
                    breakfastSlotId: breakfastSlotId,
                }
                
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
                dinnerSlotData = {dinnerSlotData}
                selectedDate = {selectedDate}
                selectedMealSlots = {selectedMealSlots}
                onChangeCourseType = {(value) => setCourseType(value)}
                saveDinnerSlot = {saveDinnerSlot}
            />
        </div>
    )
}