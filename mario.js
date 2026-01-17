const form = document.querySelector(".formulario") 
const mascara = document.querySelector(".mascaraform")

function clicknobotão(){
    form.style.left ="40%"
    form.style.transfom = "translateX(-50%)"
    mascara.style.visibility="visible"

}
function desaparecer(){
    form.style.left ="-300%"
    form.style.transfom = "translateX(0%)"
    mascara.style.visibility="hidden"
}