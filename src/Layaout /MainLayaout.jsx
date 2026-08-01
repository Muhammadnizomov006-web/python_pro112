import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Foter from './Foter'

function MainLayaout() {
    return (
        <>
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Foter />
        </>
    )
}

export default MainLayaout
