import {type PropsWithChildren, useEffect, useState} from 'react'
import SecurityContext from './SecurityContext'
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from '../services/authService.ts'
import {isExpired} from 'react-jwt'
import Keycloak from 'keycloak-js'
import type {Owner} from "../model/restaurant/Owner.ts"


const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)

export default function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInOwner, setLoggedInOwner] = useState<Owner | undefined>(undefined)
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        keycloak.init({onLoad: 'check-sso'})
    }, [])

    keycloak.onReady = () => {
        setIsInitialised(true)
    }

    keycloak.onAuthSuccess = () => {
        addAccessTokenToAuthHeader(keycloak.token)
        updateOwnerFromToken()
    }

    keycloak.onAuthLogout = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onAuthError = () => {
        removeAccessTokenFromAuthHeader()
    }

    keycloak.onTokenExpired = () => {
        keycloak.updateToken(-1).then(function () {
            addAccessTokenToAuthHeader(keycloak.token)
            updateOwnerFromToken()
        })
    }

    function login() {
        keycloak.login()
    }

    function logout() {
        setLoggedInOwner(undefined)
        removeAccessTokenFromAuthHeader()
        keycloak.logout({redirectUri: import.meta.env.VITE_APP_URL})
    }

    function isAuthenticated() {
        if (keycloak.token) return !isExpired(keycloak.token)
        else return false
    }

    function updateOwnerFromToken() {
        if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return

        const name = keycloak.idTokenParsed.given_name
        const realmRoles =
            keycloak.tokenParsed.realm_access?.roles ?? []

        setLoggedInOwner({
            name,
            roles: realmRoles,
        })
    }


    return (
        <SecurityContext.Provider
            value={{
                isInitialised,
                isAuthenticated,
                loggedInOwner,
                login,
                logout
            }}
        >
            {children}
        </SecurityContext.Provider>
    )
}
