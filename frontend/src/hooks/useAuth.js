import {

useContext

} from "react";

import {

AuthContext

} from "../context/session";

export default function useAuth(){

    return useContext(

        AuthContext

    );

}