
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest){
  const body = await req.json();
  const HS_PORTAL = process.env.HUBSPOT_PORTAL_ID;
  const HS_FORM = process.env.HUBSPOT_FORM_GUID;
  const HS_TOKEN = process.env.HUBSPOT_PRIVATE_APP_TOKEN; // scopes: forms, crm.objects.contacts.write
  try {
    if (HS_PORTAL && HS_FORM && HS_TOKEN){
      const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HS_PORTAL}/${HS_FORM}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${HS_TOKEN}`
        },
        body: JSON.stringify({
          fields: [
            { name: 'firstname', value: body.nama },
            { name: 'email', value: body.email },
            { name: 'phone', value: body.telepon },
            { name: 'company', value: body.perusahaan || '' },
            { name: 'city', value: body.kota || '' },
            { name: 'message', value: body.kebutuhan },
            { name: 'budget__c', value: body.anggaran || '' }
          ],
          context: {
            pageUri: req.headers.get('referer') || '',
            pageName: 'Kontak',
            hutk: '' // add HubSpot cookie if available on client
          }
        })
      });
      const data = await res.json().catch(()=>({}));
      return NextResponse.json({ ok: res.ok, hubspot: data }, { status: res.ok ? 200 : 500 });
    }
  } catch (e){
    console.error('HubSpot error', e);
  }
  console.log('Lead baru (no CRM configured):', body);
  return NextResponse.json({ ok: true, note: 'CRM not configured; logged to server' });
}
