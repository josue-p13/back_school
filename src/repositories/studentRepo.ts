import {prisma} from '@src/database/database'

export async function getIdByEmail(email:string){
    const user = await prisma.student.findUnique({
        where:{email},
        select:{id:true}
    })
    return user?.id || null
} 

export async function verifyPasswordByEmail(email:string, password_hash:string): Promise<Boolean> {
    const user = await prisma.student.findFirst({
        where:{email:email},
        select:{password_hash:true}
    })
    if(password_hash === user?.password_hash){
        return true
    }else{
        return false
    }
}

