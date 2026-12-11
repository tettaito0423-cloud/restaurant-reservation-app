import { useState, useEffect } from 'react';
import {fetchSchedule, DinnerSlot} from '../../../../../../../lib/getTimetable'
import DateSelecter from './DateSelecter';
import DinnerSelecter from './DinnerSelecter';

type Props = {
    mode: "create" | "detail";
    date: string;
    checkin: string;
    checkout: string;
    label: string;
    stays?: {
        dinnerId: number;
        date: string;
        courseType: CourseType;
        dinnerStartAt: string;
    }[]
    selectedDinnerSlots: {
        date: string;
        courseType: string;
        dinnerSlotId: number | null;
        isComfirmed: boolean;
        dinnerSlot: string;
    }[];
    setSelectedDinnerSlots: React.Dispatch<
        React.SetStateAction<{
            date: string;
            courseType: string;
            dinnerSlotId: number | null;
            isComfirmed: boolean;
            dinnerSlot: string;
        }[]>
    >;
    setCheckout: (date: string) => void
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
    selectedDinnerSlots,
    setSelectedDinnerSlots,
    setCheckout,
}: Props) {
    const [courseType, setCourseType] = useState<CourseType>("FULL");

    {/**checkoutの値をcheckinの翌日にする */}
    const createTommorrow = (date: string) => {
        const currentDate = new Date(date);
        currentDate.setDate(currentDate.getDate() + 1);
        const tommorrow = new Intl.DateTimeFormat("ja-JP", {
            timeZone: "Asia/Tokyo",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(currentDate).replace(/\//g, "-").replace(" ", "T");
        setCheckout(String(tommorrow))
    };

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

    {/**APIからデータを取得 */}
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



    const saveDinnerSlot = (date: string ,courseType: string, dinnerSlotId: number | null, isComfirmed: boolean, dinnerSlot: string) => {
        setSelectedDinnerSlots((prev) => [
            ...prev.filter((selectedDinnerSlot) =>
                selectedDinnerSlot.date !== date
            ),{
                date: date,
                courseType: courseType,
                dinnerSlotId: dinnerSlotId,
                isComfirmed: isComfirmed,
                dinnerSlot: dinnerSlot
            },
        ]);
    }


    


    useEffect(() => {
        createTommorrow(date)
    }, []);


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
                selectedDinnerSlots = {selectedDinnerSlots}
                onChangeCourseType = {(value) => setCourseType(value)}
                saveDinnerSlot = {saveDinnerSlot}
            />
        </div>
    )
}