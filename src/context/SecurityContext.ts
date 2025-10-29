import {createContext} from 'react'
import type {Owner} from "../model/restaurant/Owner.ts"

export type SecurityContext = {
    isInitialised: boolean
    isAuthenticated: () => boolean
    loggedInOwner: Owner | undefined
    login: () => void
}

export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInOwner: undefined,
    login: () => {
    },
})
