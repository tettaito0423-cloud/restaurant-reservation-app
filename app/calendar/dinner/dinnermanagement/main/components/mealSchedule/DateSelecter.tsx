import { CourseType } from "@prisma/client";

type Props = {
    mode: "create" | "detail";
    dates: string[];
    stays?: {
        dinnerId: number;
        date: string;
        courseType: CourseType;
        dinnerStartAt: string;
    }[];
    selectedDate: string;
    onChangeSelectedDate: (value: string) => void;
};

export default function DateSelecter({
    mode,
    dates,
    stays,
    selectedDate,
    onChangeSelectedDate,
}: Props) {
    return(
        <div>
            {mode === "create" ? (
                <div>
                    {dates.map((date) => 
                        <div>
                            <label>{date}</label>
                            <input 
                                type="radio"
                                value = {date}
                                checked = {date === selectedDate}
                                onChange={(e) =>
                                    onChangeSelectedDate?.(e.target.value)
                                }
                            />
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    {stays?.map((stay) =>
                        <div key = {stay.dinnerId}>
                            <label>{stay.date}</label>
                            <input
                                type="radio"
                                value = {stay.date}
                                checked = {stay.date === selectedDate}
                                onChange = {(e) =>
                                    onChangeSelectedDate?.(e.target.value)
                                }
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}