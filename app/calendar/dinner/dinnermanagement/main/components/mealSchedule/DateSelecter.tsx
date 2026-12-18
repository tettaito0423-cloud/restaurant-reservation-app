import { CourseType } from "@prisma/client";
import { Stays } from "../../page";

type Props = {
    mode: "create" | "detail";
    dates: string[];
    stays?: Stays[];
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
                        <div key={date}>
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
                        <div key = {stay.dinner.dinnerId}>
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