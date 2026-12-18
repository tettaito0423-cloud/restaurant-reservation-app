'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import jaLocale from '@fullcalendar/core/locales/ja';
import interactionPlugin from '@fullcalendar/interaction';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Modal from './modal';
import {fetchSchedule, MealData} from '../lib/getTimetable'


export default function Home() {

  const [firstAndLastDays, setFirstAndLastDays] = useState<string[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [date, setDate] = useState("")
  const router = useRouter()
  const [events, setEvents] = useState<{start: string}[]>([]);


  const getSchedule = async ()=> {
    if(firstAndLastDays.length === 2){
      const mealData = await fetchSchedule(firstAndLastDays);
      const filteredData = mealData.flatMap((item: any) => 
        item.dinnerSlots.filter((dinnerSlot: any) => 
          !dinnerSlot.dinnerStartAt.includes("18:15")
        ).map((dinnerSlot: any) =>({
          start: dinnerSlot.dinnerStartAt.replace(/\//g, "-").replace(" ", "T"),
        }))
      );
      setEvents(filteredData)
    }
  };

  
  useEffect(() => {
    if(firstAndLastDays.length !== 2){
      return
    }
    getSchedule()
  }, [firstAndLastDays]
  );


  
  return (
    <div>
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale={jaLocale}
        events = {events}
        eventTimeFormat={{
          hour: "2-digit",
          minute: "2-digit"
        }}
        datesSet={(info) => {
          setFirstAndLastDays([String(info.start), String(info.end)])
        }}
        dateClick={(info) =>{
          setDate(info.dateStr)
          setIsModalOpen(true)
        }}
      />
      {isModalOpen && (
        <Modal
          date ={date}
          onClose={() => {setIsModalOpen(false)}}
          onMoveRestaurant={() => {
            router.push(`/calendar/dinner/dinnertable?date=${date}`)
          }}
          onMoveFront = {()=>{
            router.push(`/calendar/dinner/dinnermanagement/main?date=${date}`)
          }}
        />
      )}
    </div>
  );
}