import fsp from "fs/promises"
import fs from "fs"
import path from "path"
import os from "os"
import zlib from "zlib"
import http from "http"

import EventEmitter from "events"
import Stream from "stream/promises"
import stream from "stream"

const event = new EventEmitter()


/*

PART 1

*/


/// ------  Q1 -------

// function currFilePath(filePath){
//    console.log({
//     File : filePath,
//     Dir : path.dirname(filePath)
//    })
// }

// currFilePath('/home/user/project/index.js')


/// ------  Q2 -------


// function fileName(filePath){
//    return path.basename(filePath)
// }


// console.log(fileName("/user/files/report.pdf"))



/// ------  Q3 -------


// function formatFile(obj){
//     let x = path.format(obj)
//     return path.normalize(x)
// }


// let objFile = { 
//     dir:"/folder",  
//     name:"app",
//     ext:".js"
// }

// console.log(formatFile(objFile))




/// ------  Q4 -------

// function fileExtention(filePath){
//    return path.extname(filePath)
// }


// console.log(fileExtention("/docs/readme.md"))



/// ------  Q5 -------

// function fileInfo(filePath){
//     const {name,ext} =  path.parse(filePath)
//     return {name,ext}
// }


// console.log(fileInfo("/home/app/main.js"))


/// ------  Q6 -------

// function isAbsolutePath(filePath){
//     return path.isAbsolute(filePath)
// }

// console.log(isAbsolutePath("/home/user/file.txt"))



/// ------  Q7 -------


// function joinPaths(paths){
//     return path.join(...paths)
// }


// let arr = ["src","components", "App.js"]

// console.log(joinPaths(arr))



//// ------  Q8 -------

// function resolveRelativePath(file){
//     return path.resolve(file)
// }

// console.log(resolveRelativePath("./index.js"))



//// ------  Q9 -------


// function joinPaths(path1,path2){
//     return path.join(path1,path2)
// }

// console.log(joinPaths("/folder1", "/folder2/file.txt"))



/// ------  Q10 -------

// async function remove(file){
//     try {
//         const x = await fsp.unlink(file)
//         console.log(`${file} deleted`)
//     } catch (error) {
//         console.log("file not exist")
//     }

// }

// remove("./src/example.txt")



/// ------  Q11 -------


// function createFolder(filePath){
//     try {
//         fs.mkdirSync(filePath , {recursive:true})
//         console.log("Success")
//     } catch (error) {
//         console.log(error.message)
//     }
// }

// createFolder("./new folder/folder2")



/// ------  Q12 -------

// event.on("start",()=>{

//     console.log("Welcome event triggered!")
// })


// event.emit("start")


/// ------  Q13 -------

// event.on("login", (name)=>{
//     console.log(`User logged in: ${name}`)
// })

// event.emit("login","ahmed")


/// ------  Q14 -------

// try {
//     const data = fs.readFileSync("file.txt", "utf-8")
//     console.log(`the file content => “${data}”`)
// } catch (error) {
//     console.log(error.message)
// }

/// ------  Q15 -------

// function writeFile(name,content){
//     try {
//         fsp.writeFile(name, content)
//     }catch (error) {
//         console.log(error.message)
//     }
// }


// writeFile("./async.txt", "Async save")


/// ------  Q16 -------

// try {
//     console.log(fs.existsSync("file.txt"))
// } catch (error) {
//     console.log(error)
// }


/// ------  Q17 -------

// console.log({Platform : os.platform(), Arch : os.arch()})



/// ------  Q18  -------

// const readstream = fs.createReadStream("./file.txt",{
//     encoding : "utf8",
    
// })

// readstream.on("data",(data)=>{
//     console.log(data)
// })



/// ------  Q19 -------

// const readstream = fs.createReadStream("source.txt")
// const writestream = fs.createWriteStream("dest.txt")


/* First Way */
// readstream.pipe(writestream)


/* Second Way */
// readstream.on("data", (data)=>{
//     writestream.write(data)
// })


/// ------  Q20 -------


// const readstream = fs.createReadStream("./data.txt")
// const writestream = fs.createWriteStream("./data.txt.gz")

// const gzip = zlib.createGzip()


// readstream.pipe(gzip).pipe(writestream)



/* 

    PART 2 

*/


http.createServer((req,res)=>{
    const {method,url} = req
    if(method == "GET" && url == "/user"){
        const another = fs.readFileSync("./users.json" ,"utf-8")
            res.write(another)
            res.end()
    }
    else if (method == "GET" && url.split("/")[1] == "user" ) {
        const another = fs.readFileSync("./users.json", "utf8")
        const parsedAnother = JSON.parse(another)
        const result = parsedAnother.findIndex((user)=> user.id == url.split("/")[2])

        if(result != -1){
            res.write(JSON.stringify(parsedAnother[result]))
            res.end()
        }else{
            res.writeHead(400)
            res.write(JSON.stringify({
                message : "User not found."
            }))
            res.end()
        }

    }
    else if(method == "POST" && url == "/user"){
        let data = ""
        req.on("data",(chunk)=>{
            data += chunk
        })
        req.on("end",()=>{
            const another = fs.readFileSync("./users.json" , "utf8")
            
            const parsedAnother = JSON.parse(another)

            const parsedData = JSON.parse(data)

            const result = parsedAnother.find((user)=> user.email == parsedData.email)
            
            if(!result){
                const userID = parsedAnother.length > 0 ? parsedAnother[parsedAnother.length-1].id + 1 : 1
                parsedData.id = userID
                parsedAnother.push(parsedData)
                fs.writeFileSync("./users.json", JSON.stringify(parsedAnother))
                res.writeHead(201)
                res.write(JSON.stringify({
                    "message" : "User added successfully." 
                }))
                res.end()
            }else{
                res.writeHead(409)
                res.write(JSON.stringify({
                   "message" : "User already exists."
                }))
                res.end()
            }
        })
    }
    else if (method == "PATCH" && url.split("/")[1] == "user"){
        let data = ""
        req.on("data",(chunk)=>{
            data += chunk
        })

        req.on("end",()=>{
            const another = fs.readFileSync("./users.json" , "utf8")
            
            const parsedAnother = JSON.parse(another)

            const parsedData = JSON.parse(data)

            const result = parsedAnother.findIndex((user)=> user.id == url.split("/")[2])

            if(result != -1){
                parsedAnother[result] = {...parsedAnother[result], ...parsedData }

                fs.writeFileSync("./users.json", JSON.stringify(parsedAnother))

                res.write(JSON.stringify({
                    "message" : `User ${Object.keys(parsedData)} updated successfully.`
                }))
                res.end()
            }else {
                res.writeHead(400)
                res.write(JSON.stringify({
                    "message" : "User ID not found."
                }))
                res.end()
            }
        })
    }
    else if (method == "DELETE" && url.split("/")[1] == "user"){
        const another = fs.readFileSync("./users.json", "utf8")
        const parsedAnother = JSON.parse(another)
        const result = parsedAnother.filter((user)=> user.id != url.split("/")[2])

        if(result.length != parsedAnother.length){
            fs.writeFileSync("./users.json", JSON.stringify(result))
            res.write(JSON.stringify({
                "message" : "User deleted successfully."
            }))
            res.end()
        }else{
            res.writeHead(400)
            res.write(JSON.stringify({
                    "message" : "User ID not found."
                }))
            res.end()
        }
    }
    else{
        res.writeHead(404)
        res.write(JSON.stringify({ message: "Not Found" }))
        res.end()
    }
}).listen(3000,()=>{
    console.log("server is running on port 3000")
})



