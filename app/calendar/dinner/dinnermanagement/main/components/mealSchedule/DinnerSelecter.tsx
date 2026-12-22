import { CourseType } from "@prisma/client";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import { Stays } from "../../page";
import { MealSlot } from "../ReservationModal";
import { MealData } from "@/lib/getTimetable";

type Props = {
    mode: "create" | "detail";
    courseType: CourseType;
    selectedDate: string;

    stays?: Stays[];

    mealData: MealData[];

    selectedDinnerSlots: MealSlot[];

    onChangeCourseType?: (value: CourseType) => void;
    saveDinnerSlot?: (date: string ,courseType: string, dinnerSlotId: number | null) => void;
};

export default function DinnerSelecter({
    mode,
    stays,
    mealData,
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
                    {mealData.length > 0 && (
                        <div>
                            <label>夕食</label>
                            <label>フルコース</label>
                            <input
                                type="radio"
                                checked = {
                                    selectedDinnerSlots.some((data) =>
                                        data.date === selectedDate && data.dinner.courseType === "FULL"
                                    )
                                }
                                value = {"FULL"}
                                onChange = {() =>
                                    saveDinnerSlot?.(selectedDate, "FULL", null)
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


                    {mealData.some((data) => data.date === selectedDate) ? (
                        mealData.filter((data) => data.date === selectedDate).map((filteredMealData) => 
                            <div key = {filteredMealData.date}>
                                {courseType === "FULL" && (
                                    <div>
                                        {filteredMealData.dinnerSlots.filter((dinnerSlot) => !dinnerSlot.dinnerStartAt.includes("18:15")).map((dinnerSlot) =>
                                            <div key = {dinnerSlot.dinnerSlotId}>
                                                <label htmlFor = "dinnerSlot"></label>
                                                <input 
                                                    type = "radio"
                                                    name = "dinnerSlot"
                                                    value = {dinnerSlot.dinnerSlotId}
                                                    checked = {
                                                        selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                            selectedDinnerSlot.dinner.courseType === "FULL" && selectedDinnerSlot.dinner.dinnerSlotId === dinnerSlot.dinnerSlotId
                                                        )
                                                    }
                                                    onChange = {() => {
                                                        saveDinnerSlot?.(selectedDate, "FULL", dinnerSlot.dinnerSlotId)
                                                    }}
                                                />{dinnerSlot.dinnerStartAt.split(" ")[1]}
                                            </div>
                                        )}
                                        <label htmlFor="dinnerSlot"></label>
                                        <input 
                                            type='radio'
                                            name = "dinnerSlot"
                                            checked = {
                                                selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.dinner.courseType == "FULL" && selectedDinnerSlot.dinner.dinnerSlotId === null
                                                )
                                            }
                                            onChange = {() =>{
                                                saveDinnerSlot?.(selectedDate, "FULL", null)
                                            }}
                                        />時間未定
                                    </div>
                                )}

                                {courseType === "HALF" && (
                                    <div>
                                        {filteredMealData.dinnerSlots.filter((dinnerSlot) => !dinnerSlot.dinnerStartAt.includes("18:00")).map((dinnerSlot) =>
                                            <div key = {dinnerSlot.dinnerSlotId}>
                                                <label htmlFor = "dinnerSlot"></label>
                                                <input 
                                                    type = "radio"
                                                    name = "dinnerSlot"
                                                    value = {dinnerSlot.dinnerSlotId}
                                                    checked = {
                                                        selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                            selectedDinnerSlot.dinner.courseType === "HALF" && selectedDinnerSlot.dinner.dinnerSlotId === dinnerSlot.dinnerSlotId
                                                        )
                                                    }
                                                    onChange = {() => {
                                                        saveDinnerSlot?.(selectedDate, "HALF", dinnerSlot.dinnerSlotId)
                                                    }}
                                                />{dinnerSlot.dinnerStartAt.split(" ")[1]}
                                            </div>
                                        )}
                                        <label htmlFor="dinnerSlot"></label>
                                        <input 
                                            type='radio'
                                            name = "dinnerSlot"
                                            checked = {
                                                selectedDinnerSlots.some((selectedDinnerSlot) =>
                                                    selectedDinnerSlot.dinner.courseType == "HALF" && selectedDinnerSlot.dinner.dinnerSlotId === null
                                                )
                                            }
                                            onChange = {() =>{
                                                saveDinnerSlot?.(selectedDate, "HALF", null)
                                            }}
                                        />時間未定
                                    </div>
                                )}
                            </div>
                        )
                    ) : (
                        <div>
                            {stays?.filter((stay) => stay.date === selectedDate).map((item) =>
                                <div key = {item.date}>
                                    <div>{item.dinner.courseType}</div>
                                    <div>{item.dinner.dinnerStartAt}</div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <div>

                </div>
            )}
        </div>
    )
}