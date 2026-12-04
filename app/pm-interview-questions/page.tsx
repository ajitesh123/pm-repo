import { BankPage, bankMetadata, type BankSearchParams } from '@/components/questions/BankPage';
type Props = { searchParams: Promise<BankSearchParams> };
export async function generateMetadata({ searchParams }: Props) { return bankMetadata(await searchParams); }
export default async function QuestionBankPage({ searchParams }: Props) { return <BankPage params={await searchParams} />; }
