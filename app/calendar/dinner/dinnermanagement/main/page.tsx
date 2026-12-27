'use client';
import styles from './DinnerManager.module.css';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {fetchSchedule, MealData} from '../../../../../lib/getTimetable'
import {fetchReservation} from '../../../../../lib/getReservations'
import CreateMealSlotModal from './CreateMealSlotModal'
import ReservationModal from './components/ReservationModal'
import { CourseType } from '@prisma/client';

export type Stays = {
      stayId: number;
      date: string;
      dinner:{
            dinnerId: number;
            courseType: CourseType;
            dinnerStartAt: string;
      };
      breakfast: {
            breakfastId: number;
            breakfastStartAt: string;
      };
}

export type Reservation = {
      id: number;
      roomNumber: string;
      checkin: string;
      checkout: string;
      adultCount: number;
      childMealCount: number;
      childNoMealCount: number;
      dietaryRestrictions: string;
      comment: string;
      stays: Stays[];
}


export default function Home() {
      const searchParams = useSearchParams();
      const date = searchParams.get('date') ?? '';
      const dates:string[] = [];
      dates.push(date);
      const router = useRouter();
      const [modalType, setModalType] = useState<'mealSlot'|'reservation' |null>(null);
      const [mealType, setMealType] = useState<'both'|'dinner'|'breakfast'>("both")
      const [mode, setMode] = useState<"create"|"detail">("create");
      const [selectedDinnerSlotIds, setSelectedDinnerSlotId] = useState<number[]>([]);
      const [selectedReservation, setSelectedReservation] = useState<Reservation | undefined>();


      const [mealData, setMealData] = useState<MealData[]>([]);
      const getSchedule = async ()=> {
            const schedule = await fetchSchedule(dates);
            setMealData(schedule);
      };
      

      {/**APIからデータ取得 */}
      const [reservations, setReservations] = useState<Reservation[]>([]);
      const getAllReservation = async ()=> {
            const reservationData = await fetchReservation(date);
            console.log("reservationData", reservationData)
            const formattedReservations: Reservation[] = reservationData.map((reservation:any) => ({
                  id: reservation.reservation.id,
                  roomNumber: reservation.reservation.roomNumber,
                  adultCount: reservation.reservation.adultCount,
                  childMealCount: reservation.reservation.childMealCount,
                  childNoMealCount: reservation.reservation.childNoMealCount,
                  checkin: reservation.reservation.checkin.replace(/-/g, "/").split("T")[0],
                  checkout: reservation.reservation.checkout.replace(/-/g, "/").split("T")[0],
                  dietaryRestrictions: reservation.reservation.dietaryRestrictions,
                  comment: reservation.reservation.comment,
                  isComfirmed: reservation.dinners.isComfirmed,
                  dinnerSlotId: reservation.dinners.dinnerSlotId,
                  stays: reservation.reservation.stays.map((item: any) => {
                        return{
                              stayId: item.id,
                              date: new Date(item.date).toLocaleDateString("ja-JP"),
                              dinner: {
                                    dinnerId: item.dinners.id,
                                    courseType: item.dinners.courseType,
                                    dinnerStartAt: item.dinners.dinnerSlot ?
                                          new Date(item.dinners.dinnerSlot.dinnerStartAt).toLocaleTimeString(
                                                "ja-JP", 
                                                {
                                                      hour: "2-digit",
                                                      minute: "2-digit",
                                                }
                                          ) : null, 
                              },
                              breakfast: {
                                    breakfastId: item.breakfast.id,
                                    breakfastStartAt: item.breakfast.breakfastSlot ?
                                          new Date(item.breakfast.breakfastSlot.breakfastStartAt).toLocaleTimeString(
                                                "ja-JP", 
                                                {
                                                      hour: "2-digit",
                                                      minute: "2-digit",
                                                }
                                          ) : null,
                              },
                        }
                  }),
            }));
            setReservations(formattedReservations);
      };

      const displayedReservations = reservations.filter((reservation) =>{
            if (mealType === "both") {
                  return true;
            } else if (mealType === "dinner") {
                  return reservation.stays.some((stay) => stay.dinner.courseType !== null);
            } else {
                  return reservation.stays.some((stay) => stay.dinner.courseType === null);
            }
      })


      useEffect(() => {
            getSchedule()
            mealData.map((e)=> e.dinnerSlots.map((item: any) => {
                  setSelectedDinnerSlotId([...selectedDinnerSlotIds, item.dinnerSlotId])
            }));
      }, []);

      useEffect(() => {
            if(modalType === null){
                  getAllReservation();
            }
      }, [modalType]);


      return(
            <div className = {styles.page}>
                  <div className={styles.header}>
                        <p>{date}</p>
                        <button
                              className={styles.calendar} 
                              onClick={() => {
                                    router.push(`/`)
                              }}>
                              カレンダー
                        </button>
                  </div>

                  {mealData.length > 0 &&(
                        <div>
                              <div>
                                    <button
                                          onClick={()=>{
                                                setSelectedReservation(undefined)
                                                setModalType('reservation')
                                                setMode("create")
                                          }}
                                    >
                                          追加
                                    </button>


                                    {/*プラン別予約一覧*/}
                                    <div>
                                          <button
                                                className={`${styles.btn} ${styles.btnLine}`}
                                                onClick={() => 
                                                      setMealType("both")
                                                }>
                                                すべて
                                          </button>
                                          <button
                                                className={`${styles.btn} ${styles.btnLine}`}
                                                onClick = {() =>{
                                                      setMealType("dinner")
                                                }}>
                                                夕食
                                          </button>
                                          <button
                                                className={`${styles.btn} ${styles.btnLine}`}
                                                onClick = {() =>{
                                                      setMealType("breakfast")
                                                }}>
                                                朝食
                                          </button>
                                    </div>
                                    {mealType === "dinner" &&(
                                          <div>
                                                {mealData.map((data) =>
                                                      <div key = {data.date}>
                                                            {data.dinnerSlots.map((dinnerSlot) => 
                                                                  <div key={dinnerSlot.dinnerSlotId}>
                                                                        <button className={`${styles.btn} ${styles.btnLine}`}>
                                                                              {dinnerSlot.dinnerStartAt.split(" ")[1]}
                                                                        </button>
                                                                  </div>
                                                            )}
                                                            
                                                      </div>
                                                )}
                                          </div>
                                    )}
                              
                                    <table className = {styles.table}>
                                          <thead>
                                                <tr>
                                                      <th>部屋番号</th>
                                                      <th>大人</th>
                                                      <th>子供（食事あり）</th>
                                                      <th>子供（食事なし）</th>
                                                      <th>コース</th>
                                                      <th>夕食時間</th>
                                                      <th>食事制限</th>
                                                </tr>
                                          </thead>
                                          <tbody>
                                                {displayedReservations.map((reservation) => 
                                                      <tr
                                                            key = {reservation.id}
                                                            onClick = {() => {
                                                                  setSelectedReservation(reservation)
                                                                  setMode("detail")
                                                                  setModalType("reservation")
                                                            }}>
                                                            <td>{reservation.roomNumber}</td>
                                                            <td>{reservation.adultCount}</td>
                                                            <td>{reservation.childMealCount}</td>
                                                            <td>{reservation.childNoMealCount}</td>
                                                            {reservation.stays.filter((stay) => 
                                                                  stay.date.replace(/\//g, "-") === date).map((item) => 
                                                                        item.dinner.courseType === "FULL" ?(
                                                                              <td   key = {item.dinner.dinnerId}>
                                                                                    フル
                                                                              </td>
                                                                        ) : (
                                                                              <td   key = {item.dinner.dinnerId}>
                                                                                    ハーフ
                                                                              </td>
                                                                        )
                                                                  )
                                                            }
                                                            {reservation.stays.filter((stay) => 
                                                                  stay.date.replace(/\//g, "-") === date).map((item) =>
                                                                        <td   key = {item.dinner.dinnerId}>
                                                                              {item.dinner.dinnerStartAt}
                                                                        </td>
                                                            )}
                                                            <td>{reservation.dietaryRestrictions}</td>
                                                      </tr>
                                                )}
                                          </tbody>
                                    </table> 
                              </div>
                        </div>

                  )}
                  
                  {mealData.length === 0 &&(
                        <div>
                              <button onClick={()=>setModalType('mealSlot')}>
                              新規作成
                              </button>
                        </div>
                  )}

                  {modalType === 'mealSlot' &&(
                        <CreateMealSlotModal
                              date={date}
                              onClose={() => {setModalType(null)}}
                              getSchedule = {getSchedule}
                        />
                  )}

                  {modalType === 'reservation' &&(
                        <ReservationModal
                              mode = {mode}
                              date = {date}
                              reservation = {selectedReservation}
                              onClose={()=>{setModalType(null)}}
                        />
                  )}
            </div>
      )

}