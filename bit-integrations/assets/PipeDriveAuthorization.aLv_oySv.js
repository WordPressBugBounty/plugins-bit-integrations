import{_ as t,j as s}from"./main.2.11.2.js";import{A as m}from"./AddNewConnection.CLV53GR3.js";import{A as l}from"./Authorization.DR9BD_qC.js";import{t as u}from"./TutorialLink.Oy1FMXQf.js";import"./react-router.BiLdldC0.js";import"./react-vendor.BZTAuXQx.js";import"./connectionApi.C_ryzB0o.js";import"./Note.CoVRkswr.js";import"./SnackMsg.d5YTe8np.js";import"./ConfirmModal.C9Haol4P.js";import"./oauthHelper.Bg6_iubl.js";import"./BackIcn.C1HSEhnh.js";import"./Integrations.BX3a9tQU.js";import"./Table.B5lqTWhE.js";import"./index.Cj5suhk1.js";import"./InfoIcn._xVTl6JW.js";function z({pipeDriveConf:o,setPipeDriveConf:e,step:r,setstep:p,isInfo:n}){var i;const a=`
    <h4>${t("Step of generate API token:","bit-integrations")}</h4>
    <ul>
      <li>${t("Goto","bit-integrations")} <a href="https://app.pipedrive.com/settings/api">${t("Generate API Token","bit-integrations")}</a></li>
      <li>${t("Copy the <b>Token</b> and paste into <b>API Token</b> field of your authorization form.","bit-integrations")}</li>
      <li>${t("Finally, click <b>Authorize</b> button.","bit-integrations")}</li>
  </ul>
  `;return s.jsx(l,{config:o,setConfig:e,step:r,setStep:p,isInfo:n,tutorialTitle:"Pipedrive",tutorialLinks:((i=u)==null?void 0:i.pipeDrive)||{},authDetails:{authType:m.API_KEY,apiEndpoint:"https://api.pipedrive.com/api/v2/persons",method:"GET",key:"api_token",addTo:"query"},noteDetails:{note:a}})}export{z as default};
