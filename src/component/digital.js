
import React, { useEffect, useState } from 'react';
import './digital.css';

function Digit(){
    const[currenttime,setCurrentTime]=useState(new Date());

    useEffect(()=>{
        const timer=setInterval(()=>{
            setCurrentTime(new Date());
        },1000);
        return()=>clearInterval(timer);
    },[]);

    const formatTimeWithLoadingZero=(num)=>{
        return num < 10 ?`0${num}`:num;
    };

    const formatHour=(hour)=>{
        return hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    };

    const formatDate=(date)=>{
        const options={weekday:"long",year:"numeric",month:"long",day:"numeric"};
        return date.toLocaleDateString(undefined,options);
    }

    return(
        <>
        <div className='digital-clock'>
            <h1>Digital Clock</h1>
            <div className='time'>
                {formatTimeWithLoadingZero(formatHour(currenttime.getHours()))}
                :{formatTimeWithLoadingZero(currenttime.getMinutes())}
                :{formatTimeWithLoadingZero(currenttime.getSeconds())}
                {currenttime.getHours() >= 12 ? "PM" : "AM"}
            </div>
            <div className='date'>{formatDate(currenttime)}</div>
        </div>
        </>
    )
}
export default Digit;
