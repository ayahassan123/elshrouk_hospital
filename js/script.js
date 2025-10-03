// let form = document.getElementById("contact-form")
// let userName = document.getElementById("userName")
// let subject = document.getElementById("subject")
// let email = document.getElementById("email")
// let message = document.getElementById("message")  

// function showError(input, msg) {
//     let formcontrol = input.parentElement
//     formcontrol.className = "content-form-error"
//     let span = formcontrol.querySelector("span")
//     span.innerText = msg
// }

// function showInput(input) {
//     let formcontrol = input.parentElement
//     formcontrol.className = "content-form"
// }

// form.addEventListener("submit", (e) => {
   
//     let valid = true

//     if (userName.value.trim() === "") {
//         showError(userName, "Enter a valid user name")
//         valid = false
//     } else {
//         showInput(userName)
//     }

//     if (email.value.trim() === "") {
//         showError(email, "Enter a valid email")
//         valid = false
//     } else {
//         showInput(email)
//     }

//     if (subject.value.trim() === "") {
//         showError(subject, "Enter a valid subject")
//         valid = false
//     } else {
//         showInput(subject)
//     }

//     if (message.value.trim() === "") {
//         showError(message, "Enter a valid message")
//         valid = false
//     } else {
//         showInput(message)
//     }

//     if (!valid) {
//         e.preventDefault()  
//     }
// })


    let form = document.getElementById("contact-form")
    let userName = document.getElementById("userName")
    let subject = document.getElementById("subject")
    let email = document.getElementById("email")
    let message = document.getElementById("message")  
    let successMsg = document.getElementById("success-message")

    function showError(input, msg) {
        let formcontrol = input.parentElement
        formcontrol.className = "content-form-error"
        let span = formcontrol.querySelector("span")
        span.innerText = msg
    }

    function showInput(input) {
        let formcontrol = input.parentElement
        formcontrol.className = "content-form"
        let span = formcontrol.querySelector("span")
        span.innerText = ""
    }

    form.addEventListener("submit", (e) => {
        let valid = true

        if (userName.value.trim() === "") {
            showError(userName, "من فضلك ادخل الاسم")
            valid = false
        } else {
            showInput(userName)
        }

        if (email.value.trim() === "") {
            showError(email, "من فضلك ادخل البريد الإلكتروني")
            valid = false
        } else {
            showInput(email)
        }

        if (subject.value.trim() === "") {
            showError(subject, "من فضلك ادخل الموضوع")
            valid = false
        } else {
            showInput(subject)
        }

        if (message.value.trim() === "") {
            showError(message, "من فضلك اكتب الرسالة")
            valid = false
        } else {
            showInput(message)
        }

        if (!valid) {
            e.preventDefault()
        } else {
            // ✅ FormSubmit يرسل الرسالة ويعرض نجاح
            successMsg.style.display = "block"
            successMsg.innerText = "✅ تم إرسال رسالتك بنجاح!"
            
            setTimeout(() => {
              successMsg.style.display = "none"
            }, 5000)
        }
    })
  


