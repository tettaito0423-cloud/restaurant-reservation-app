
export type MealData = {
  date: string,
  dinnerSlots:{
    dinnerSlotId: number,
    dinnerStartAt : string,
  }[],
  breakfastSlots: {
    breakfastSlotId: number,
    breakfastStartAt: string,
  }[],
}



export const fetchSchedule = async (dates:string[]) => {
  const res = await fetch(`/api/save?dates=${dates.join(",")}`);
  const json: MealData[] = await res.json();
  return json;
};