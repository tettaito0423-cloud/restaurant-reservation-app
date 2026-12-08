type Props = {
    mode: "create" | "detail";
    dates: string[];
    selectedDate: string;
    onChangeSelectedDate: (value: string) => void;
};

export default function DateSelecter({
    mode,
    dates,
    selectedDate,
    onChangeSelectedDate,
}: Props) {
    console.log("dates", dates)
    return(
        <div>
            {mode === "create" ? (
                <div>
                    {dates.map((date) =>
                        <div key = {date}>
                            <label>{date}</label>
                            <input
                                type="radio"
                                name = "date"
                                value = {date}
                                checked = {date === selectedDate}
                                onChange = {(e) =>
                                    onChangeSelectedDate?.(e.target.value)
                                }
                            />
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    {dates.map((date) =>
                        <div key = {date}>
                            <label>{date}</label>
                            <input
                                type="radio"
                                name = "date"
                                value = {date}
                                checked = {date === selectedDate}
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