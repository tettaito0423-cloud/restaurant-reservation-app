import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { create } from "domain";

export async function POST(req: Request) {
    const {
        roomNumber, 
        adultCount, 
        childMealCount,
        childNoMealCount, 
        checkin, 
        checkout, 
        dietaryRestrictions, 
        comment,
        selectedDinnerSlots,
    } = await req.json();
    

    const reservation = await prisma.reservation.create({
        data:{
            roomNumber: roomNumber,
            adultCount: adultCount,
            childMealCount: childMealCount,
            childNoMealCount: childNoMealCount,
            checkin: checkin,
            checkout: checkout,
            dietaryRestrictions: dietaryRestrictions,
            comment: comment,
            stays: {
                create: selectedDinnerSlots.map((selectedDinnerSlot: any) => ({
                    date: new Date(selectedDinnerSlot.date),
                    dinners: {
                        create: {
                            courseType: selectedDinnerSlot.courseType,
                            dinnerSlotId: selectedDinnerSlot.dinnerSlotId,
                            isComfirmed: selectedDinnerSlot.isComfirmed,
                        }
                    }
                })),
            },
        },
    });
    return NextResponse.json(reservation);
}

export async function GET(req: Request){
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date");

    const foundData = await prisma.stay.findMany({
        where: {
            date: {
                gte: new Date(`${date}T00:00:00+09:00`),
                lt: new Date(`${date}T23:59:59.999+09:00`),
            }
        },
        include: {
            reservation: {
                include: {
                    stays: {
                        include: {
                            dinners: {
                                include: {dinnerSlot: true}
                            },
                            breakfasts: {
                                include: {breakfastSlot: true}
                            },
                        }
                    },
                },
            },
            dinners: {
                include: {dinnerSlot: true}
            },
            breakfasts: {
                include: {breakfastSlot: true}
            },
        },
    });
    console.log("foundData", foundData);
    return NextResponse.json(foundData);
}