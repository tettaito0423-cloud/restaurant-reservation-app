import { CourseType } from "@prisma/client";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";

type Props = {
    mode: "create" | "detail";
    courseType: CourseType;
    selectedDate: string;

    stays?: {
        dinnerId: number;
        date: string;
        courseType: CourseType;
        dinnerStartAt: string;
    }[];

    dinnerSlotData: {
        date: string,
        dinnerSlots: {
            id: number,
            dinnerStartAt: string
        }[]
    }[];

    selectedDinnerSlots: {
        date: string;
        courseType: string;
        dinnerSlotId: number | null;
        isComfirmed: boolean;
        dinnerSlot: string;
    }[];

    onChangeCourseType?: (value: CourseType) => void;
    saveDinnerSlot?: (date: string ,courseType: string, dinnerSlotId: number | null, isComfirmed: boolean, dinnerSlot: string) => void;
};

export default function DinnerSelecter({
    mode,
    stays,
    dinnerSlotData,
    courseType,
    selectedDate,
    selectedDinnerSlots,
    onChangeCourseType,
    saveDinnerSlot,
}: Props) {
    return(
        <div>
            {mode === "create" ? (
                <div>
                    {dinnerSlotData.length > 0 && (
                        <div>
                            <label>夕食</label>
                            <label>フルコース</label>
                            <input
                                type="radio"
                                checked = {courseType === "FULL"}
                                value = {"FULL"}
                                onChange = {() =>
                                    onChangeCourseType?.("FULL")
                                }
                            />
                            <label>ハーフコース</label>
                            <input
                                type="radio"
                                checked = {courseType === "HALF"}
                                value = {"HALF"}
                                onChange = {() => 
                                    onChangeCourseType?.("HALF")
                                }
                            />
                        </div>
                    )}


                    {dinnerSlotData.some((dinnerSlot) => dinnerSlot.date === selectedDate) ? (
                        dinnerSlotData.filter((dinnerSlot) => dinnerSlot.date === selectedDate).map((selectedDinnerSlot) =>(
                            <div key = {selectedDinnerSlot.date}>
                                {courseType === "FULL" && (
                                    <div>
                                        {selectedDinnerSlot.dinnerSlots.filter((filteredDinnerSlot) => filteredDinnerSlot.dinnerStartAt.split("T")[1] !== "18:15").map((item) =>
                                            <div key = {item.id}>
                                                <label>
                                                    <input 
                                                        type="radio"
                                                        name = "dinnerSlot"
                                                        value = {item.id}
                                                        checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                            selectedDinnerSlot.courseType === "FULL" && selectedDinnerSlot.dinnerSlotId === item.id
                                                        )}
                                                        onChange = {() => {
                                                            saveDinnerSlot?.(selectedDate, "FULL", item.id, true, item.dinnerStartAt)
                                                        }}
                                                    />{item.dinnerStartAt.split("T")[1]}
                                                </label>
                                            </div>
                                        )}
                                        <label>
                                            <input 
                                                type='radio'
                                                name = "dinnerSlot"
                                                checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.courseType == "FULL" &&
                                                        selectedDinnerSlot.dinnerSlotId === null
                                                )}
                                                onChange={() => 
                                                    saveDinnerSlot?.(selectedDinnerSlot.date, "FULL", null, false, "")
                                                }
                                            />時間未定
                                        </label>
                                    </div>
                                )}
                            
                                {courseType === "HALF" && (
                                    <div>
                                        {selectedDinnerSlot.dinnerSlots.filter((filteredDinnerSlot) => filteredDinnerSlot.dinnerStartAt.split("T")[1] !== "18:00").map((item) =>
                                            <div 
                                                key = {item.id}
                                            >
                                                <label>
                                                    <input 
                                                        type="radio"
                                                        name = "dinnerSlot"
                                                        value = {item.id}
                                                        checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                            selectedDinnerSlot.courseType === "HALF" && selectedDinnerSlot.dinnerSlotId === item.id
                                                        )}
                                                        onChange = {(e) => {
                                                            saveDinnerSlot?.(selectedDinnerSlot.date, "HALF", item.id, true, item.dinnerStartAt)
                                                        }}
                                                    />{item.dinnerStartAt.split("T")[1]}
                                                </label>
                                            </div>
                                        )}
                                        <label>
                                            <input 
                                                type='radio'
                                                name = "dinnerSlot"
                                                checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.courseType == "HALF" &&
                                                        selectedDinnerSlot.dinnerSlotId === null
                                                )}
                                                onChange={() => 
                                                    saveDinnerSlot?.(selectedDinnerSlot.date, "FULL", null, false, "")
                                                }
                                            />時間未定
                                        </label>
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div>
                            <label>タイムテーブル未設定</label>
                            <input 
                                type="radio"
                                
                            />
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    {stays?.filter((stay) => 
                        stay.date === selectedDate).map((item) =>
                            <div>
                                <div>{item.courseType}</div>
                                <div>{item.dinnerStartAt}</div>
                            </div>
                    )}
                </div>
            )}
        </div>
    )
}