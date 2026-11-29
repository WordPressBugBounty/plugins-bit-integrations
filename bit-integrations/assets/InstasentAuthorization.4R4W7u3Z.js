import{_ as t,j as s}from"./main.2.11.2.js";import{A as p}from"./AddNewConnection.CLV53GR3.js";import{A as m}from"./Authorization.DR9BD_qC.js";import"./react-router.BiLdldC0.js";import"./react-vendor.BZTAuXQx.js";import"./connectionApi.C_ryzB0o.js";import"./Note.CoVRkswr.js";import"./SnackMsg.d5YTe8np.js";import"./ConfirmModal.C9Haol4P.js";import"./oauthHelper.Bg6_iubl.js";import"./BackIcn.C1HSEhnh.js";import"./TutorialLink.Oy1FMXQf.js";import"./Integrations.BX3a9tQU.js";import"./Table.B5lqTWhE.js";import"./index.Cj5suhk1.js";import"./InfoIcn._xVTl6JW.js";function y({instasentConf:i,setInstasentConf:o,step:n,setstep:e,isInfo:a}){const r=`
    <h4>${t("Steps to generate an API token:","bit-integrations")}</h4>
    <ul>
      <li>${t("Go to the","bit-integrations")} <a href="https://app.instasent.com/" target="_blank" rel="noreferrer">${t("Instasent Dashboard","bit-integrations")}</a>.</li>
      <li>${t("Copy the <b>API Token</b> and paste it into the bearer token field.","bit-integrations")}</li>
      <li>${t("Finally, authorize and save the connection.","bit-integrations")}</li>
    </ul>`;return s.jsx(m,{config:i,setConfig:o,step:n,setStep:e,isInfo:a,tutorialLinkKey:"instasent",tutorialTitle:"Instasent",authDetails:{authType:p.BEARER_TOKEN,apiEndpoint:"https://api.instasent.com/organization/account",method:"GET"},noteDetails:{note:r}})}export{y as default};
