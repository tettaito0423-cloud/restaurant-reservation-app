type Props = {
    mode: "create" | "detail";
    dates: string[];
    checkin: string;
    checkout: string;
    value: string;
    onChange?: (value: string) => void;
};

export default function DateSelecter({
    mode,
    dates,
    checkin,
    checkout,
    value,
    onChange,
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
                                value = {value}
                                checked = {day === `${new Date(checkin).getMonth() + 1}/${new Date(checkin).getDate()}`}
                                onChange = {(e) => onChange?.(e.target.value)}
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