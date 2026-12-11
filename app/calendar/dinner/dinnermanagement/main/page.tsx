'use client';
import styles from './DinnerManager.module.css';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {fetchSchedule, DinnerSlot} from '../../../../../lib/getTimetable'
import {fetchReservation} from '../../../../../lib/getReservations'
import DinnerManager from './DinnerManager'
import NarrowDown from './NarrowDown'
import CreateMealSlotModal from './CreateMealSlotModal'
import ReservationModal from './components/ReservationModal'
import { discoverValidationDepths } from 'next/dist/server/app-render/instant-validation/instant-validation';
import { resolveSoa } from 'dns';
import { CourseType } from '@prisma/client';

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
      stays: {
            dinnerId: number;
            date: string;
            courseType: CourseType;
            dinnerStartAt: string;
      }[]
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


      const [dinnerSlotData, setDinnerSlotData] = useState<DinnerSlot[]>([]);
      const getSchedule = async ()=> {
            const schedule = await fetchSchedule(dates);
            setDinnerSlotData(schedule);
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
                  checkin: reservation.reservation.checkin,
                  checkout: reservation.reservation.checkout,
                  dietaryRestrictions: reservation.reservation.dietaryRestrictions,
                  comment: reservation.reservation.comment,
                  isComfirmed: reservation.dinners.isComfirmed,
                  dinnerSlotId: reservation.dinners.dinnerSlotId,
                  stays: reservation.reservation.stays.map((item: any) => {
                        return{
                              dinnerId: item.dinners.id,
                              date: new Date(item.date).toLocaleDateString("ja-JP"),
                              courseType: item.dinners.courseType,
                              dinnerStartAt: item.dinners.dinnerSlot
                                    ? new Date(item.dinners.dinnerSlot.dinnerStartAt).toLocaleTimeString("ja-JP", {
                                          hour: "2-digit",
                                          minute: "2-digit",
                                    })
                                    : null, 
                        }
                  }),
            }));
            setReservations(formattedReservations);
      };

      const displayedReservations = reservations.filter((reservation) =>{
            if (mealType === "both") {
                  return true;
            } else if (mealType === "dinner") {
                  return reservation.stays.some((stay) => stay.courseType !== null);
            } else {
                  return reservation.stays.some((stay) => stay.courseType === null);
            }
      })


      useEffect(() => {
            getSchedule()
            dinnerSlotData.map((e)=>{
                  setSelectedDinnerSlotId([...selectedDinnerSlotIds, e.id])
            });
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

                  {dinnerSlotData.length > 0 &&(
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
                                                {dinnerSlotData.map((dinnerSlot) =>
                                                      <div key = {dinnerSlot.id}>
                                                            <button className={`${styles.btn} ${styles.btnLine}`}>
                                                                  {dinnerSlot.dinnerStartAt.split("T")[1]}
                                                            </button>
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
                                                                        item.courseType === "FULL" ?(
                                                                              <td   key = {item.dinnerId}>
                                                                                    フル
                                                                              </td>
                                                                        ) : (
                                                                              <td   key = {item.dinnerId}>
                                                                                    ハーフ
                                                                              </td>
                                                                        )
                                                                  )
                                                            }
                                                            {reservation.stays.filter((stay) => 
                                                                  stay.date.replace(/\//g, "-") === date).map((item) =>
                                                                        <td   key = {item.dinnerId}>
                                                                              {item.dinnerStartAt}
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
                  
                  {dinnerSlotData.length === 0 &&(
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