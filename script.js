



class Election {


    constructor(candidates, parties, screen, keyboard) {

        this._currentCand = "";
        this._keyboard = keyboard;
        this._screen = screen;
        this._screen_default_dom = screen.cloneNode(true).innerHTML

        this._candidates = candidates;
        this._parties = parties;
        this._currentCandRole = "Deputado Federal" //First letters neeed to be capitalized
        this._rolesConfig = [
            {
                name: "Deputado Federal",
                nums: 4,
                subs: 0
            },
            {
                name: "Deputado Estadual",
                nums: 5,
                subs: 0

            },
            {
                name: "Senador",
                nums: 3,
                subs: 2,

            },

            {
                name: "Governador",
                nums: 2,
                subs: 1

            },
            {
                name: "Presidente",
                nums: 2,
                subs: 1

            }

        ]



        this._main = screen.querySelector(".main")
        this._imgArea = screen.querySelector(".imgArea")
        this._footer = screen.querySelector(".screenFooter")


        this._voteTypes = ["Branco","Legenda","Candidato"]

        this._mainConfig = {
            top_legend: ".topLegend",
            main_container: ".main",
            main_candidate_role: ".candRole",
            candidate_numbers: ".candNums",
            candidate_num_label: ".label.num",
            candidate_num: "candNum",
            candidate_number_focus: "numTurn",
            party_label: ".party-label",
            party_value: ".partyValue",
            main_candidate_name: ".mainCandName",
            main_candidate_name_label: ".label.mainNameLabel",
            substitute_name: ".subsNames",
            substitute_label: ".subsNames .label",
            vote_result_msg: ".msg",
            imgs_container: ".imgsArea",
            main_candidate_img: ".mainImgcontainer img",
            main_img_desc_element: "span",
            substitute_imgs: ".substituteImgs .imgContainer img",
            subs_img_desc_element: "span",
            vote_confimation_instructions: ".screenFooter",
            legends_voteAd: ".legendsVoteAd",
            keyboardNumKey: "numbtn",
            white_vote: ".whiteVote",
            final_vote:".finalVote"
        };
        this._documentCandTemplate = document.querySelector(this._mainConfig.template);

        this._keyboard.addEventListener("click", (e) => {

            const numTurn = document.querySelector("." + this._mainConfig.candidate_number_focus)

            if (e.target.classList.contains("button")) {

                const btnAudio = document.querySelector(".buttonAudio")

                this,this.playAudio(btnAudio)
            }
            if (e.target.classList.contains("numbtn") && !!numTurn) {

               
                this.numsSteps(e.target.textContent)
            }
            if (e.target.classList.contains("correct")) {

                this.startElection()
            }

            if (e.target.classList.contains("whiteVoteBtn")) {

                if (this._voteState == "") {

                    this.whiteVote();
                } else {

                    return
                }
            }

            if(e.target.classList.contains("confirm")){

                
                if(this._voteState!==""){
                    if(this._voteState=="s-legenda"){

                        this.legendVoteFinalStep()
                        return
                    }
                    setTimeout( ()=>{
                        const voteAudio = document.querySelector(".confirmAudio")
                    this.playAudio(voteAudio)

                        if(this._currentCandRole==this._rolesConfig[this._rolesConfig.length-1].name){
                            console.log("true")

                            this.finalVote()
                        }else{
                           const index= this._rolesConfig.findIndex(role => role.name == this._currentCandRole )
                           
                           this._currentCandRole=this._rolesConfig[index+1].name;
                           this.startElection()
                        }


                    } ,100) 
                    


                }
        
            }
        })

        this.startElection = function () {
            this._screen.innerHTML = this._screen_default_dom;
            this._currentCand = "";
            this._currentParty = "";
            this._voteState = "";

            //federalVote
            const mainContainer = this._screen.querySelector(this._mainConfig.main_container)


            for (let i = 0; i < this._rolesConfig.find((el) => el.name == this._currentCandRole).nums; i++) {

                const numContainer = document.createElement("div")

                numContainer.classList.add(this._mainConfig.candidate_num)

                if (i == 0) {

                    numContainer.classList.add(this._mainConfig.candidate_number_focus)
                }

                mainContainer.querySelector(this._mainConfig.candidate_numbers).
                    append(numContainer)
            }
            mainContainer.querySelector(this._mainConfig.main_candidate_role).innerText = this._currentCandRole
            this.updateTemplate(mainContainer)







        }





        this.updateTemplate =  function (newMainTemplate) {

            this._screen.querySelector(this._mainConfig.main_container).innerHTML = newMainTemplate.innerHTML;

        }

        this.numsSteps = function (numstring) {

            const numActive = document.querySelector("." + this._mainConfig.candidate_number_focus);

            if (numActive) numActive.textContent = numstring;

            this._currentCand += numstring;

            if (!!numActive.nextElementSibling) {


                this.updateAnimatinNum(numActive.nextElementSibling)



                if (this._currentCand.length == 2 && this.canLegendVote()) {

                    const party = this.getParty(this._currentCand)
                    this._currentParty = party;
                    if (party) {

                        this._voteState = "s-legenda";
                        this.setFirstStepValues(party)
                        // only for federal and state deputies>>
                        document.querySelector(this._mainConfig.legends_voteAd).style.display = "block";

                    } else {
                        this._voteState = "nulo";
                        this.wrongNumMSg();
                        document.querySelector(this._mainConfig.vote_result_msg).textContent = "Voto nulo"
                        document.querySelector(this._mainConfig.vote_confimation_instructions).style.display = "flex"
                    }




                }





            } else {



                const candidateNum = this._currentCand

                const candidateObj = this.getCandidate(this._currentCandRole, candidateNum);
                this.updateAnimatinNum()

                if (candidateObj) {

                    this._voteState = "candidato";
                    document.querySelector(this._mainConfig.legends_voteAd).style.display = "none";


                    document.querySelector(this._mainConfig.main_candidate_img).src = candidateObj.img;
                    document.querySelector(this._mainConfig.main_candidate_name_label).textContent = "nome:";
                    document.querySelector(this._mainConfig.main_candidate_name).textContent = candidateObj.name

                 

                    //not deputy exception
                    if (this._currentCand.length == this.getCandConfigByRole(this._currentCandRole).nums && !this.canLegendVote()) {

                        const party = this.getParty(candidateObj.party)
                        this._currentParty = party;

                        this.setFirstStepValues(party)
                        document.querySelector(".mainImgcontainer").querySelector("span")
                            .textContent = this._currentCandRole;

                        if (candidateObj.substitutes) {

                            document.querySelectorAll(".substituteImgs .imgContainer").forEach((el, i) => {

                                el.querySelector("img").src = candidateObj.substitutes[i].img
                                el.querySelector("span").textContent = candidateObj.substitutes[i].role

                                document.querySelectorAll(".subsNames .label")[i].textContent = candidateObj.substitutes[i].role + ":";
                                document.querySelectorAll(".subsNames .subsName")[i].textContent = candidateObj.substitutes[i].name;


                            })

                        } else {
                            const imgCont = document.querySelector(".substituteImgs .imgContainer")
                            imgCont.nextElementSibling.style.display = "none";

                            imgCont.querySelector("img").src = candidateObj.vice.img;
                            imgCont.querySelector("span").textContent = candidateObj.vice.role

                            document.querySelectorAll(".subsNames .label")[1].textContent = candidateObj.vice.role + ":";
                            document.querySelectorAll(".subsNames .subsName")[1].textContent = candidateObj.vice.name;

                        }

                    }





                    this.verifyVoteMsg()

                    document.querySelector(this._mainConfig.imgs_container).style.display = "flex";



                } else {
                    document.querySelector(this._mainConfig.legends_voteAd).style.display = "none";

                    const candNameInput = document.querySelector('.infoContainer').nextElementSibling
                    if (this._currentParty && this.canLegendVote()) {
                        candNameInput.textContent = "Candidato Inexistente!"

                        this.legendVoteFinalStep()
                    } else {
                        this.wrongNumMSg();
                        this._voteState = "nulo";
                        document.querySelector(this._mainConfig.vote_result_msg).textContent = "Voto Nulo";

                    }

                    if (!this.canLegendVote()) {

                        document.querySelector(this._mainConfig.vote_confimation_instructions).style.display = "flex";

                    }

;
                    candNameInput.style.display="inline-block";
                    candNameInput.style.padding="5px";
                    candNameInput.style.fontSize="0.8rem";
                    candNameInput.style.textTransform = "uppercase";
                    this.verifyVoteMsg()



                }

            }



        }
        this.canLegendVote = function(){

           return  this._currentCandRole.includes("Deputado") || this._currentCandRole.includes("Vereador")
             
        }
        this.legendVoteFinalStep = function () {
            document.querySelector(this._mainConfig.legends_voteAd).style.display = "none";
            document.querySelector(this._mainConfig.vote_result_msg).textContent = "Voto na legenda";
            this._voteState = "legenda";
        }

        this.whiteVote = function () {
            document.querySelector(this._mainConfig.white_vote).style.display = "flex"
            document.querySelectorAll("." + this._mainConfig.candidate_num).forEach(el => el.style.display = "none")
            this.setFooterInstructions()

            document.querySelector
            this.topLegend()
            this.removeNumTurn()
            this._voteState = "white"

        }
        this.removeNumTurn = function () {

            const numTurn = document.querySelector("." + this._mainConfig.candidate_number_focus)
            if (numTurn) {
                numTurn.classList.remove(this._mainConfig.candidate_number_focus)
            }
        }
        this.wrongNumMSg = function () {
            this.topLegend()
            const party = document.querySelector(this._mainConfig.party_value)
            party.textContent = "Número errado"
            party.style.fontSize = "1.2rem";
            party.style.textTransform = "uppercase";


        }
        this.playAudio= function(audio){

            if (audio.paused) {

                audio.play()
            }
            
        }
        this.topLegend = function () {
            document.querySelector(this._mainConfig.top_legend).textContent = "Seu voto para"

        }
        this.setFirstStepValues = function (party) {
            this.topLegend()
            document.querySelector(this._mainConfig.candidate_num_label).textContent = "Number:"
            document.querySelector(this._mainConfig.party_label).textContent = "Partido:"
            document.querySelector(this._mainConfig.party_value).textContent = party.name
            this.setFooterInstructions();



        }
        this.setFooterInstructions = function () {

            document.querySelector(this._mainConfig.vote_confimation_instructions).style.display = "flex";
        }
        this.candNotFindMSg = function () {



        }
        this.getParty = function (partyId) {


            const party = this._parties.find(el => el.id == partyId)
            return party;
        }
        this.getCandidate = function (role, num) {

            switch (role) {

                case this._rolesConfig[0].name:

                    return this._candidates.federal_deputy.find((cand) => cand.id == num)


                case this._rolesConfig[1].name:

                    return this._candidates.state_deputy.find((cand) => cand.id == num)


                case this._rolesConfig[2].name:

                    return this._candidates.senator.find((cand) => cand.id == num)


                case this._rolesConfig[3].name:

                    return this._candidates.governor.find((cand) => cand.id == num)


                case this._rolesConfig[4].name:

                    return this._candidates.president.find((cand) => cand.id == num)

            }


        }
        this.getCandConfigByRole = function (role) {


            return this._rolesConfig.find(roleObj => roleObj.name == role);

        }
        this.finalVote= function(){
            document.querySelector(this._mainConfig.white_vote).style.display = "none"
            document.querySelector(this._mainConfig.final_vote).classList.add("active")
            document.querySelector(this._mainConfig.main_container).style.display="none"
            document.querySelector(this._mainConfig.vote_confimation_instructions).style.display="none";
            document.querySelector(this._mainConfig.imgs_container).style.display="none"
            const audio = document.querySelector(".finalAudio")
            this.playAudio(audio)

        }

        this.verifyVoteMsg = function () {

            const footer = document.querySelector(this._mainConfig.vote_confimation_instructions);
            const footerContent = footer.innerHTML
            const cloneMsgEl = document.querySelector(this._mainConfig.vote_result_msg).cloneNode()
            cloneMsgEl.textContent = "Confira seu voto!";
            cloneMsgEl.style.alignSelf = "center"
            footer.style.justifyContent = "center";
            footer.innerHTML = ""
            footer.append(cloneMsgEl)

            setTimeout(() => {
                footer.style.justifyContent = "unset";
                footer.innerHTML = footerContent

            }, 1500)
        }
        this.updateAnimatinNum = function (newActiveNum) {

            const numActive = document.querySelector("." + this._mainConfig.candidate_number_focus);
            numActive.classList.remove(this._mainConfig.candidate_number_focus)
            if (newActiveNum) {
                newActiveNum.classList.add(this._mainConfig.candidate_number_focus)
            }
        }

    }




}



const screenEl = document.querySelector(".urn .screen")
const keyboardEl = document.querySelector(".urn .keyboard")
const election2023 = new Election(candidates, parties, screenEl, keyboardEl)
election2023.startElection()


