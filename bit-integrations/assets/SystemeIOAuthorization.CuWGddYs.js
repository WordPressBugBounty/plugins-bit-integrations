import{_ as t,j as p}from"./main.2.11.5.js";import{t as l}from"./TutorialLink.spCCdfhl.js";import{A as m}from"./AddNewConnection.CFsJocwY.js";import{A as g}from"./Authorization.Bbw5QwLF.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.7SVMaYl0.js";import"./Note.tSVobCYY.js";import"./SnackMsg.C3_yQe4H.js";import"./ConfirmModal.DOoIM-pM.js";import"./oauthHelper.Bv4SGWiR.js";import"./BackIcn.CBHiEar2.js";import"./Integrations.DKPET1vE.js";import"./Table.CpS-UdJB.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ByeRtn2Q.js";function C({systemeIOConf:o,setSystemeIOConf:e,step:r,setStep:s,isInfo:n}){var i;const a=`
            <h4>${t("To Get API Key & API Secret","bit-integrations")}</h4>
            <ul>
                <li>${t("Visit","bit-integrations")} <a href="https://systeme.io/dashboard/profile/public-api-settings" target="_blank" rel="noreferrer">${t("Systeme.io Public API Settings","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
                <li>${t("First go to your SystemeIO dashboard.","bit-integrations")}</li>
                <li>${t('Click go to "Settings" from Right Top corner',"bit-integrations")}</li>
                <li>${t('Then Click "Public API Keys" from the "Settings Menu"',"bit-integrations")}</li>
                <li>${t('Then Click "Create Api key"',"bit-integrations")}</li>
                <li>${t('Then copy "API Token"',"bit-integrations")}</li>
            </ul>`;return p.jsx(g,{config:o,setConfig:e,step:r,setStep:s,isInfo:n,tutorialTitle:"SystemeIO",tutorialLinks:((i=l)==null?void 0:i.systemeIO)||{},authDetails:{authType:m.API_KEY,apiEndpoint:"https://api.systeme.io/api/contacts",method:"GET",key:"x-api-key"},noteDetails:{note:a}})}export{C as default};
