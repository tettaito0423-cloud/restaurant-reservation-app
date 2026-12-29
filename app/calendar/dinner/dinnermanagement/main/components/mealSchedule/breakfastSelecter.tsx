import { useState, useEffect } from 'react';
import { CourseType } from "@prisma/client";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import { Stays } from "../../page";
import { DinnerSlot } from "../ReservationModal";
import { MealData } from "@/lib/getTimetable";

type Props = {
    mode: "create" | "detail";
    selectedDate: string;
    stays?: Stays[];
    mealData: MealData[];
};

export default function breakfastSelecter({
    mode,
    stays,
    selectedDate,
    mealData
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