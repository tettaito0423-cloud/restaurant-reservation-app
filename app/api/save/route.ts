import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import ReservationDateField from "@/app/calendar/dinner/dinnermanagement/main/components/fields/ReservationDateField";


export async function POST(req: Request) {
  
  const {date, dinnerSlots, breakfastSlots} =await req.json();
  const nextDateObj = new Date(`${date}T00:00:00`);
  nextDateObj.setDate(nextDateObj.getDate() + 1);
  const nextDate = [
    nextDateObj.getFullYear(),
    String(nextDateObj.getMonth() + 1).padStart(2, "0"),
    String(nextDateObj.getDate()).padStart(2, "0")
  ].join("-");



  //既存データを削除
  const startDinnerDate = new Date(`${date}T00:00:00+09:00`);
  const endDinnerDate = new Date(`${date}T00:00:00+09:00`);
  endDinnerDate.setDate(endDinnerDate.getDate() + 1);
  await prisma.dinnerSlot.deleteMany({
    where:{
      dinnerStartAt:{
        gte: startDinnerDate,
        lt: endDinnerDate,
      }
    }
  });
  const startBreakfastDate = new Date(`${nextDate}T00:00:00+09:00`);
  const endBreakfastDate = new Date(`${nextDate}T00:00:00+09:00`);
  endDinnerDate.setDate(endDinnerDate.getDate() + 1);
  await prisma.breakfastSlot.deleteMany({
    where: {
      breakfastStartAt: {
        gte: startBreakfastDate,
        lt: endBreakfastDate,
      }
    }
  })

  

  //データを登録
  const dinnerData = dinnerSlots.map((time: string) => ({
    dinnerStartAt: new Date(`${date}T${time}:00`),
  }))
  const breakfastData = breakfastSlots.map((time: string) => ({
    breakfastStartAt: new Date(`${nextDate}T${time}:00`)
  }))
  await prisma.dinnerSlot.createMany({
    data: dinnerData,
  });
  await prisma.breakfastSlot.createMany({
    data: breakfastData,
  });

  return Response.json({ message: "保存しました" });
}


export async function GET(req: Request){

  const { searchParams } = new URL(req.url);
  const datesParams = searchParams.get("dates");
  const dates = datesParams ? datesParams.split(","): [];
  const startDate = 0; 
  const endDate = 1;
  const japanTime = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const formatJapanTime = (date: Date) => {
    return japanTime.format(date);
  };
  const start = new Date(dates[startDate]);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  console.log("start", start)
  console.log("end", end)
  const breakfastStart = new Date(start);
  breakfastStart.setDate(breakfastStart.getDate() + 1);
  const breakfastEnd = new Date(end);
  breakfastEnd.setDate(breakfastEnd.getDate() + 1);
  console.log("breakfastStart", breakfastStart)
  console.log("breakfastEnd", breakfastEnd)


  if(dates.length === 0){
    return NextResponse.json([]);
  } else if (dates.length === 1) {
    const foundDinnerData = await prisma.dinnerSlot.findMany({
      where: {
        dinnerStartAt: {
          gte: start,
          lt: end
        }
      }
    });
    const foundBreakfastData = await prisma.breakfastSlot.findMany({
      where: {
        breakfastStartAt: {
          gte: start,
          lte: end
        }
      }
    });
    const groupedData = Object.groupBy(foundDinnerData, (data) => 
      formatJapanTime(data.dinnerStartAt).split(" ")[0]
    );
    const moldedData = Object.entries(groupedData ?? {}).map(
      ([date, dinnerSlots]) => ({
        date,
        dinnerSlots,
      })
    );
    const result = moldedData.map((data: any) => {
      return {
        date: data.date,
        dinnerSlots: data.dinnerSlots.map((item: any) => ({
          dinnerSlotId: item.id,
          dinnerStartAt: formatJapanTime(item.dinnerStartAt),
        }))
      }
    })
    return NextResponse.json(result);
  } else {
    const foundDinnerData = await prisma.dinnerSlot.findMany({
      where: {
        dinnerStartAt: {
          gte: new Date(dates[startDate]),
          lt: new Date(dates[endDate]),
        },
      },
    });
    const foundBreakfastData = await prisma.breakfastSlot.findMany({
      where: {
        breakfastStartAt: {
          gte: start,
          lte: end
        }
      }
    });
    console.log("foundDinnerData", foundDinnerData)
    console.log("foundBreakfastData", foundBreakfastData)
    const groupedData = Object.groupBy(foundDinnerData, (data) => 
      formatJapanTime(data.dinnerStartAt).split(" ")[0]
    );
    const moldedData = Object.entries(groupedData ?? {}).map(
      ([date, dinnerSlots]) => ({
        date,
        dinnerSlots,
      })
    );
    const result = moldedData.map((data: any) => {
      return {
        date: data.date,
        dinnerSlots: data.dinnerSlots.map((item: any) => ({
          dinnerSlotId: item.id,
          dinnerStartAt: formatJapanTime(item.dinnerStartAt),
        })),
      }
    });
    return NextResponse.json(result);
  }
}