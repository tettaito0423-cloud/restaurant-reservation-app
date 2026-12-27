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

export default function breakfastSelecter({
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

                </div>
            ) : (
                <div>

                </div>
            )}
        </div>
    )
}