import{_ as t,j as p}from"./main.2.11.4.js";import{A as l}from"./AddNewConnection.B-Mwgc0F.js";import{t as m}from"./TutorialLink.D8y0XS4F.js";import{A as d}from"./Authorization.BV-DGgND.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.C9G1v9iI.js";import"./Note.B6ILae-G.js";import"./SnackMsg.OauAubmf.js";import"./ConfirmModal.Bz4KtYgl.js";import"./oauthHelper.BYmObZwk.js";import"./BackIcn.BEju_mhR.js";import"./Integrations.DrHsX4dn.js";import"./Table.DP6gyupl.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.Co6H66xM.js";function P({brilliantDirectoriesConf:e,setBrilliantDirectoriesConf:o,step:r,setstep:n,isInfo:a}){var i;const s=`
  <small class="d-blk mt-5">
    ${t("Generate an API key from your Brilliant Directories admin:","bit-integrations")}
    <b>${t("Developer Hub &gt; Generate API Key","bit-integrations")}</b>.
    ${t("Most endpoints also require the","bit-integrations")}
    <b>${t("Advanced Endpoints","bit-integrations")}</b>
    ${t("toggle to be enabled on that key.","bit-integrations")}
  </small>
  `;return p.jsx(d,{config:e,setConfig:o,step:r,setStep:n,isInfo:a,tutorialTitle:"Brilliant Directories",tutorialLinks:((i=m)==null?void 0:i.brilliantDirectories)||{},authDetails:{addTo:"header",apiEndpoint:"{endpoint_base}/api/v2/token/verify",extraFields:[{label:t("Site URL","bit-integrations"),name:"endpoint_base",placeholder:"https://your-directory.com",required:!0}],authType:l.API_KEY,key:"X-Api-Key",method:"GET"},noteDetails:{note:s}})}export{P as default};
