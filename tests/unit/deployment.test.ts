import {describe,it,expect} from "vitest";
import {runtimeConfiguration} from "../../deploy/runtime-config.mjs";
const valid={MONGODB_URI:"mongodb://mongo:27018/?replicaSet=rs0&directConnection=true",MONGODB_DB:"modeva_restore_1234567890abcdef",APP_ORIGIN:"https://modeva.example.test",SESSION_PASSWORD:"a".repeat(64),MODEVA_ALLOW_DEMO_SETUP:"false"};
describe("hosted runtime configuration",()=>{
 it("rejects the old invalid origin and accepts the actual Render service origin",()=>{
  expect(runtimeConfiguration({...valid,APP_ORIGIN:"https://modeva.invalid"}).valid).toBe(false);
  expect(runtimeConfiguration({...valid,APP_ORIGIN:"https://modeva-demo.onrender.com",RENDER:"true",RENDER_EXTERNAL_URL:"https://modeva-demo.onrender.com"}).valid).toBe(true);
  expect(runtimeConfiguration({...valid,APP_ORIGIN:"https://other-service.onrender.com",RENDER:"true",RENDER_EXTERNAL_URL:"https://modeva-demo.onrender.com"}).valid).toBe(false);
 });
 it("accepts runtime-only HTTPS configuration without claiming an online deployment",()=>{expect(runtimeConfiguration(valid)).toMatchObject({valid:true,issues:[],externalDeploymentVerified:false});});
 it("rejects HTTP, path-bearing or credential-bearing origins before the server starts",()=>{for(const APP_ORIGIN of ["http://modeva.example.test","https://modeva.example.test/path","https://name:password@modeva.example.test","https://modeva.example.test/"]){expect(runtimeConfiguration({...valid,APP_ORIGIN}).valid).toBe(false);}});
 it("rejects missing or placeholder secrets and accidentally public server credentials without echoing them",()=>{for(const SESSION_PASSWORD of ["","short","REPLACE_"+"s".repeat(64)])expect(runtimeConfiguration({...valid,SESSION_PASSWORD}).valid).toBe(false);const secret="private-secret-marker";const result=runtimeConfiguration({...valid,NEXT_PUBLIC_MONGODB_URI:secret});expect(result.valid).toBe(false);expect(JSON.stringify(result)).not.toContain(secret);});
 it("rejects demo setup, malformed ports and reused adapter credentials",()=>{expect(runtimeConfiguration({...valid,MODEVA_ALLOW_DEMO_SETUP:"true"}).valid).toBe(false);for(const PORT of ["0","65536","3000extra"])expect(runtimeConfiguration({...valid,PORT}).valid).toBe(false);expect(runtimeConfiguration({...valid,MODEVA_MOCK_PAYMENT_BEARER:valid.SESSION_PASSWORD}).valid).toBe(false);expect(runtimeConfiguration({...valid,MODEVA_MOCK_PAYMENT_BEARER:"b".repeat(64),MODEVA_MOCK_REFUND_BEARER:"c".repeat(64)}).valid).toBe(true);});
});
