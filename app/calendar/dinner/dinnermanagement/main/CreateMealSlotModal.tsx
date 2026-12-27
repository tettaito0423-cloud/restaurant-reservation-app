'use client';

import styles from '../../../../Modal.module.css';
import { useState, useEffect } from 'react';
import {fetchSchedule, MealData} from '../../../../../lib/getTimetable'
import { padStart } from '@fullcalendar/core/internal';
import { ST } from 'next/dist/shared/lib/utils';

type Props = {
    date: string;
    onClose: () => void;
    getSchedule: () => void;
};

export default function Modal({
  date,
  onClose,
  getSchedule
}: Props) {


  const [part, setPart] = useState("");
  const [firstDinnerSlot, setFirstDinnerSlot] = useState("");
  const [secondDinnerSlot, setSecondDinnerSlot] = useState("");
  const [thirdDinnerSlot, setThirdDinnerSlot] = useState("");
  const halfCourseFirstSlot = "18:15";

  const [firstBreakfastSlot, setFirstBreakfastSlot] = useState("");
  const [secondBreakfastSlot, setSecondBreakfastSlot] = useState("");
  const [breakfastTimeSlots, setBreakfastTimeSlots] = useState<String[]>([])


  const getBreakfastSlots = (startTime: string, endTime: string, interval = 15) => {
    const toMinutes = (hhmm: string) => {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    };

    const start = toMinutes(startTime);
    const end = toMinutes(endTime);

    const breakfastSlots = [];
    for (let current = start; current <= end; current += interval) {
      const h = String(Math.floor(current / 60)).padStart(2, "0");
      const m = String(current % 60).padStart(2, "0");
      breakfastSlots.push(`${h}:${m}`);
    }
    return breakfastSlots
  }
  useEffect(() => {
    const breakfastSlots = getBreakfastSlots(firstBreakfastSlot, secondBreakfastSlot)
    setBreakfastTimeSlots(breakfastSlots)
    console.log("breakfastTimeSlots", breakfastTimeSlots)
  }, [firstBreakfastSlot, secondBreakfastSlot]);



  const handleSave = async () => {
    const dinnerSlots:string[] = [firstDinnerSlot, halfCourseFirstSlot, secondDinnerSlot, thirdDinnerSlot].filter(Boolean);
    const breakfastSlots = breakfastTimeSlots;

    await fetch('/api/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        date,
        dinnerSlots,
        breakfastSlots,
      }),
    });
    getSchedule()
    onClose();
  };

  

  
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>


        <button onClick={onClose}>
            X
        </button>
        <h2>{date}</h2>
        <label>夕食</label>
        <select
          value={part}
          onChange={(e)=>setPart(e.target.value)}
        >
          <option value="">--1 つ選択してください--</option>
          <option value="2部制">2部制</option>
          <option value="3部制">3部制</option>
        </select>


        {part === "2部制" &&(
          <div>
            <input
              type="time"
              step={300}
              min="00:00"
              value={firstDinnerSlot}
              onChange={(e)=>{
                setFirstDinnerSlot(e.target.value)
                console.log("firstDinnerSlot", firstDinnerSlot)
              }}
            />
            <input
              type="time"
              step={300}
              min="00:00"
              value={secondDinnerSlot}
              onChange={(e)=>
                setSecondDinnerSlot(e.target.value)
              }
            />
          </div>
        )}

        {part === "3部制" &&(
          <div>
            <input
              type="time"
              step={300}
              value={firstDinnerSlot}
              onChange={(e)=> {
                setFirstDinnerSlot(e.target.value)
              }}
            />
            <input
              type="time"
              step={300}
              value={secondDinnerSlot}
              onChange={(e)=> 
                setSecondDinnerSlot(e.target.value)
              }
            />
            <input
              type="time"
              value={thirdDinnerSlot}
              onChange={(e)=> 
                setThirdDinnerSlot(e.target.value)
              }
            />
          </div>
        )}


        <div>朝食</div>
          <div>
            <label htmlFor="">第一部</label>
            <input 
              type="time" 
              step={900}
              value = {firstBreakfastSlot}
              onChange={(e) => 
                setFirstBreakfastSlot(e.target.value)
              }
            />
          </div>
          <div>
            <label htmlFor="">最終部</label>
            <input 
              type="time" 
              step={900}
              value = {secondBreakfastSlot}
              onChange={(e) => 
                setSecondBreakfastSlot(e.target.value)
              }
            />
          </div>


        <button onClick={handleSave}>
            登録
        </button>


      </div>
    </div>
  );
}