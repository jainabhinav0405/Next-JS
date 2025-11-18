export interface AuthOptions{
    JWTSecret:string //camelCasing
    expiresIn:string | number
}