import {useStore} from "@/store";
import {get} from "@/net"

export const apiUserInfo = (loadingRef)=>{
    loadingRef.value = true
    const store = useStore()
    get('/api/user/info',(data)=>{
        store.user = data
        loadingRef.value = false
    })
}