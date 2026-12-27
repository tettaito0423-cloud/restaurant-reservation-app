import { useState, useEffect } from 'react';
import { CourseType } from "@prisma/client";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import { Stays } from "../../page";
import { DinnerSlot } from "../ReservationModal";
import { MealData } from "@/lib/getTimetable";

type Props = {
    mode: "create" | "detail";
    courseType: CourseType;
    selectedDate: string;

    stays?: Stays[];

    mealData: MealData[];

    selectedDinnerSlots: DinnerSlot[];

    onChangeCourseType?: (value: CourseType) => void;
    saveDinnerSlot?: (date: string ,courseType: CourseType, dinnerSlotId: number | null) => void;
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

useEffect(() => {
    const selectedDinner = selectedDinnerSlots.find(
        (item) => item.date === selectedDate
    );

    if (selectedDinner) {
        onChangeCourseType?.(selectedDinner.dinner.courseType ?? "FULL");
    } else {
        onChangeCourseType?.("FULL");
    }
}, [selectedDate]);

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
                                    courseType === "FULL"
                                }
                                value = {"FULL"}
                                onChange = {() =>
                                    onChangeCourseType?.("FULL")
                                }
                            />
                            <label>ハーフコース</label>
                            <input
                                type="radio"
                                checked = {
                                    courseType === "HALF"
                                }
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
                                                        saveDinnerSlot?.(selectedDate, courseType, dinnerSlot.dinnerSlotId)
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
                                                saveDinnerSlot?.(selectedDate, courseType, null)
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
                                                        saveDinnerSlot?.(selectedDate, courseType, dinnerSlot.dinnerSlotId)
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
                                                saveDinnerSlot?.(selectedDate, courseType, null)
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