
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
  const json = await res.json();
  const formattedJson: MealData[] = json.map((item: any) => ({
    date: item.dinnerStartAt.split(" ")[0],
    dinner: {
      dinnerSlotId: item.id,
      dinnerStartAt: item.dinnerStartAt,
    }
  }))
  console.log("formattedJson", formattedJson)
  return formattedJson
};