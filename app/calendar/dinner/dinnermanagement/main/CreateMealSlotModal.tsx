'use client';

import styles from '../../../../Modal.module.css';
import { useState, useEffect } from 'react';
import {fetchSchedule, MealData} from '../../../../../lib/getTimetable'
import { padStart } from '@fullcalendar/core/internal';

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
  const halfFirstSlot = "18:15";

  const [firstBreakfastSlot, setFirstBreakfastSlot] = useState("");
  const [secondBreakfastSlot, setSecondBreakfastSlot] = useState("");
  const [thirdBreakfastSlot, setThirdBreakfastSlot] = useState("");
  const [fourthBreakfastSlot, setFourthBreakfastSlot] = useState("");
  const [fifthBreakfastSlot, setFifthBreakfastSlot] = useState("");
  const [sixthBreakfastSlot, setSixthBreakfastSlot] = useState("");
  const [seventhBreakfastSlot, setSeventhBreakfastSlot] = useState("");


  const createBreakfastSche = (breakfastSlot: string) => {
    const [hour, minute] = breakfastSlot.split(":").map(Number);
    const date = new Date();
    date.setHours(hour, minute + 15, 0, 0);
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  }

  const handleBreakfastSlotChange = (value: string) => {
    setFirstBreakfastSlot(value);

    const second = createBreakfastSche(value);
    setSecondBreakfastSlot(second);

    const third = createBreakfastSche(second);
    setThirdBreakfastSlot(third);

    const fourth = createBreakfastSche(third);
    setFourthBreakfastSlot(fourth);

    const fifth = createBreakfastSche(fourth);
    setFifthBreakfastSlot(fifth);

    const sixth = createBreakfastSche(fifth);
    setSixthBreakfastSlot(sixth);

    const seventh = createBreakfastSche(sixth);
    setSeventhBreakfastSlot(seventh);
  };


  const handleSave = async () => {
    const dinnerSlots:string[] = [firstDinnerSlot, halfFirstSlot, secondDinnerSlot, thirdDinnerSlot].filter(Boolean);
    const breakfastSlots: string[] = [firstBreakfastSlot, secondBreakfastSlot, thirdBreakfastSlot, fourthBreakfastSlot, fifthBreakfastSlot, sixthBreakfastSlot, seventhBreakfastSlot];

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
              value={firstDinnerSlot}
              onChange={(e)=>{
                setFirstDinnerSlot(e.target.value)
              }}
            />
            <input
              type="time"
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
              value={firstDinnerSlot}
              onChange={(e)=> {
                setFirstDinnerSlot(e.target.value)
              }}
            />
            <input
              type="time"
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
            <input 
              type="time" 
              value = {firstBreakfastSlot}
              onChange={(e) => 
                handleBreakfastSlotChange(e.target.value)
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