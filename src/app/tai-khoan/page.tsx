import Link from "next/link";
import { getDatabase } from "../../../database/client";
import { ownProfile, profileView } from "../../../database/account-service";
import { requirePageAccount } from "@/lib/server/account-pages";
import { AccountShell } from "@/components/account-shell";
import { ProfileEditor } from "@/components/profile-editor";
import { roleLabels, type Profile } from "@/lib/account-ui";
export const metadata = { title: "Tài khoản của bạn" };
export const dynamic = "force-dynamic";
export default async function AccountPage() {
  await requirePageAccount();
  const { actor, account } = await requirePageAccount();
  const customer = account.roles.includes("Customer");
  const profile = customer ? profileView(await ownProfile(await getDatabase(), actor)) as Profile : null;
  return <AccountShell active="/tai-khoan" email={account.displayLogin}><div className="page-heading"><p className="eyebrow">TÀI KHOẢN CỦA BẠN</p><h1>Chào {profile?.contact.name ?? "bạn"}.</h1><p>Thông tin gọn gàng, mỗi lần ghé lại nhẹ nhàng hơn.</p></div>{profile ? <ProfileEditor initial={profile} /> : <div className="panel"><h2>Tài khoản nhân viên</h2><p className="role-line">{account.roles.map(r => roleLabels[r]).join(" · ") || "Chưa có quyền đang hoạt động"}</p><Link className="button button-primary" href="/van-hanh">Mở không gian làm việc</Link></div>}</AccountShell>;
}
