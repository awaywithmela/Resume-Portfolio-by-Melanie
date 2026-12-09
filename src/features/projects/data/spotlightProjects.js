// Import images
import imgMobile from '@/assets/images/Mobile.png'
import imgGame from '@/assets/images/Game.png'
import imgAMS from '@/assets/images/AMS.png'
import imgGSD from '@/assets/images/GSD.png'

export const projects = [
    {
        title: "Student Expense Tracker",
        description: "A comprehensive mobile budgeting application designed for students. Features real-time transaction tracking, budget goals, and data visualization.",
        tech: ["Flutter", "FastAPI"],
        image: imgMobile,
        link: "https://github.com/Araanna/FASTAPI-PHINMA-COC-STUDENT-EXPENSE-TRACKER"
    },
    {
        title: "Reservation Monitoring System",
        description: "Capstone project implementing a full-scale reservation and monitoring system for campus facilities, significantly improving administrative efficiency.",
        tech: ["Flutter", "ReactJS", "C#"],
        image: imgGSD,
        link: null,
    },
    {
        title: "Attendance and Management System",
        description: "Attendance and Management System for student campus events and activities.",
        image: imgAMS,
        tech: ["Vuejs", "FastAPI", "MySQL"],
        link: "https://github.com/Araanna/IT-DAYS---ATTENDANCE-MONITORING-SYSTEM"
    },
    {
        title: "Unity RPG Game",
        description: "2D Action RPG implementing classic platformer mechanics, custom physics, inventory systems, and enemy AI behaviors.",
        tech: ["Unity", "C#"],
        image: imgGame,
        link: "https://github.com/Araanna/gamedev_website"
    }
]

