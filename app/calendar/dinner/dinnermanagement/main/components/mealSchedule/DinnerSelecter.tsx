import { CourseType } from "@prisma/client";

type Props = {
    mode: "create" | "detail";
    dinnerSlotData: {
        date: string,
        dinnerSlots: {
            id: number,
            dinnerStartAt: string
        }[]
    }[];
    courseType: CourseType;
    selectedDate: string;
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
    dinnerSlotData,
    courseType,
    selectedDate,
    selectedDinnerSlots,
    onChangeCourseType,
    saveDinnerSlot,
}: Props) {
    return(
        <div>
            <div>
                {dinnerSlotData.length > 0 && (
                    <div>
                        <label>夕食</label>
                        <div>
                            <label>フルコース</label>
                            <input
                                type="radio"
                                name = "courseType"
                                checked = {courseType === "FULL"}
                                value = {"FULL"}
                                onChange = {(e) =>
                                    onChangeCourseType?.("FULL")
                                }
                            />
                            <label>ハーフコース</label>
                            <input
                                type="radio"
                                name = "courseType"
                                checked = {courseType === "HALF"}
                                value = {"HALF"}
                                onChange = {(e) => 
                                    onChangeCourseType?.("HALF")
                                }
                            />
                        </div>
                    </div>
                )}
                {dinnerSlotData.filter((dinnerSlot) => dinnerSlot.date === selectedDate).map((filteredDinnerSlotData) =>
                    <div key = {filteredDinnerSlotData.date}>
                        {courseType === "FULL" && (
                            <div>
                                {filteredDinnerSlotData.dinnerSlots.filter((filteredDinnerSlot) => filteredDinnerSlot.dinnerStartAt.split("T")[1] !== "18:15").map((n) =>
                                    <div 
                                        key = {n.id}>
                                        <label>
                                            <input 
                                                type="radio"
                                                name = "dinnerSlot"
                                                value = {n.id}
                                                checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.courseType === "FULL" && selectedDinnerSlot.dinnerSlotId === n.id
                                                )}
                                                onChange = {() => {
                                                    saveDinnerSlot?.(filteredDinnerSlotData.date, "FULL", n.id, true, n.dinnerStartAt)
                                                }}
                                            />{n.dinnerStartAt.split("T")[1]}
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
                                            saveDinnerSlot?.(filteredDinnerSlotData.date, "FULL", null, false, "")
                                        }
                                    />時間未定
                                </label>
                            </div>
                        )}
                    
                        {courseType === "HALF" && (
                            <div>
                                {filteredDinnerSlotData.dinnerSlots.filter((filteredDinnerSlot) => filteredDinnerSlot.dinnerStartAt.split("T")[1] !== "18:00").map((n) =>
                                    <div 
                                        key = {n.id}
                                    >
                                        <label>
                                            <input 
                                                type="radio"
                                                name = "dinnerSlot"
                                                value = {n.id}
                                                checked = {selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.courseType === "HALF" && selectedDinnerSlot.dinnerSlotId === n.id
                                                )}
                                                onChange = {(e) => {
                                                    saveDinnerSlot?.(filteredDinnerSlotData.date, "HALF", n.id, true, n.dinnerStartAt)
                                                }}
                                            />{n.dinnerStartAt.split("T")[1]}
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
                                            saveDinnerSlot?.(filteredDinnerSlotData.date, "FULL", null, false, "")
                                        }
                                    />時間未定
                                </label>
                            </div>
                        )}
                        <div>

                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}