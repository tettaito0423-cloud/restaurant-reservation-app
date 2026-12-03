type Props = {
    mode: "create" | "detail";
    dates: string[];
    checkin: string;
    checkout: string;
    selectedDate: string;
    onChangeSelectedDate: (value: string) => void;
};

export default function DateSelecter({
    mode,
    dates,
    checkin,
    checkout,
    selectedDate,
    onChangeSelectedDate,
}: Props) {
    return(
        <div>
            {mode === "create" ? (
                <div>
                    {dates.map((day) =>
                        <div key = {day}>
                            <label>{day}</label>
                            <input
                                type="radio"
                                name = "date"
                                value = {day}
                                checked = {day === selectedDate}
                                onChange = {(e) =>
                                    onChangeSelectedDate?.(e.target.value)
                                }
                            />
                        </div>
                    )}
                </div>
            ) : (
                <div></div>
            )}
        </div>
    )
}