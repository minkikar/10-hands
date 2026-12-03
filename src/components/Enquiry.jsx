import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Split from './Split.jsx';
import { SERVICES, PARTNER_TYPES } from '../data/services.js';
import { SITE } from '../config.js';
import { waLink } from '../lib/whatsapp.js';

const FIELDS = ['name', 'phone', 'location', 'service', 'description'];
const PHONE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;
const EMPTY = { name: '', phone: '', location: '', service: '', description: '' };

function validate(v) {
  const e = {};
  const name = v.name.trim();
  if (!name) e.name = 'Enter your name so we know who to ask for.';
  else if (name.length < 2) e.name = 'Name looks too short.';
  else if (!/^[\p{L} .'-]+$/u.test(name)) e.name = 'Use letters only in the name.';
  const phone = v.phone.replace(/[\s()-]/g, '');
  if (!phone) e.phone = 'Enter a phone number so we can call you back.';
  else if (!PHONE_RE.test(phone)) e.phone = 'Enter a 10-digit Indian mobile number, e.g. 98765 43210.';
  if (!v.location.trim()) e.location = 'Enter your locality, e.g. Kukatpally or Medak town.';
  else if (v.location.trim().length < 3) e.location = 'Add a little more detail to the location.';
  if (!v.service) e.service = 'Choose the service you need, or "Something else".';
  const d = v.description.trim();
  if (!d) e.description = 'Describe the work in a line or two.';
  else if (d.length < 10) e.description = 'Add a bit more detail, at least 10 characters, so the right person comes prepared.';
  return e;
}

function details(v) {
  const join = /^Register as/.test(v.service);
  return {
    service: v.service && v.service !== 'Something else' ? v.service : undefined,
    intro: join ? `Hi 10 HANDS, I'd like to ${v.service.charAt(0).toLowerCase()}${v.service.slice(1)}.` : undefined,
    name: v.name, phone: v.phone, location: v.location, description: v.description,
  };
}

export default function Enquiry({ preset }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('editing'); // editing | sending | done
  const [delivered, setDelivered] = useState(false);
  const [failed, setFailed] = useState(false);
  const doneRef = useRef(null);
  const formRef = useRef(null);
  const submitText = SITE.formEndpoint ? 'Send enquiry' : 'Review enquiry';

  // "Use the form" links elsewhere preselect the category.
  useEffect(() => {
    if (preset.value) setValues((v) => ({ ...v, service: preset.value }));
  }, [preset]);

  const setField = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validate(next)[name] }));
  };
  const blur = (name) => {
    if (!values[name]) return;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validate(values)[name] }));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setFailed(false);
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
    const first = FIELDS.find((f) => errs[f]);
    if (first) { formRef.current.elements[first].focus(); return; }

    let ok = false;
    if (SITE.formEndpoint) {
      setStatus('sending');
      try {
        const body = new FormData();
        FIELDS.forEach((f) => body.append(f, values[f]));
        if (SITE.web3formsKey) body.append('access_key', SITE.web3formsKey);
        body.append('subject', `10 HANDS enquiry: ${values.service}`);
        const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
        ok = res.ok;
      } catch { ok = false; }
      if (!ok) { setStatus('editing'); setFailed(true); return; }
    }
    setDelivered(ok);
    setStatus('done');
  };

  useEffect(() => { if (status === 'done') doneRef.current?.focus(); }, [status]);

  const firstName = values.name.trim().split(/\s+/)[0];
  const wa = waLink(details(values));
  const field = (name, label, props = {}, hint) => {
    const id = `f-${name}`;
    const Tag = props.as || 'input';
    const { as, ...rest } = props;
    return (
      <div className={`field${name === 'description' ? ' field--wide' : ''}`}>
        <label className="field__l" htmlFor={id}>{label}</label>
        <Tag
          className="input" id={id} name={name} value={values[name]}
          onChange={(e) => setField(name, e.target.value)} onBlur={() => blur(name)}
          aria-invalid={errors[name] ? 'true' : 'false'}
          aria-describedby={`${hint ? `${id}-hint ` : ''}${id}-err`}
          {...rest}
        >{rest.children}</Tag>
        {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
        <p className="err" id={`${id}-err`} aria-live="polite">{errors[name] || ''}</p>
      </div>
    );
  };

  return (
    <section className="sec sec--deep" id="enquire" aria-labelledby="enq-h">
      <div className="wrap enq-grid">
        <div className="enq-grid__a">
          <p className="eyebrow">06 · Contact</p>
          <Split id="enq-h" text="Start an enquiry" />
          <p className="lede">Fill this in and continue on WhatsApp, or message us directly. Either way, a person from the 10 HANDS team replies.</p>
          <ul className="contact">
            <li><a href={waLink()} target="_blank" rel="noopener"><Icon name="wa" />WhatsApp the team</a></li>
            <li><a href={SITE.phoneHref}><Icon name="phone" /><span>{SITE.phoneDisplay}</span></a></li>
          </ul>
        </div>

        <div className="glass enq" data-glow="">
          <form className="enq__form" noValidate onSubmit={submit} ref={formRef} hidden={status === 'done'}>
            <div className="enq__fields">
              {field('name', 'Full name', { autoComplete: 'name', placeholder: 'e.g. Sravani Reddy' })}
              {field('phone', 'Phone number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '10-digit mobile' })}
              {field('location', 'Location', { autoComplete: 'address-level3', placeholder: 'Locality, e.g. Kondapur' }, 'Area or landmark is enough for now.')}
              {field('service', 'Service category', {
                as: 'select',
                children: (
                  <>
                    <option value="">Choose a service</option>
                    <optgroup label="Home services">{SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}</optgroup>
                    <optgroup label="Join 10 HANDS">{PARTNER_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}</optgroup>
                    <option value="Something else">Something else / not sure</option>
                  </>
                ),
              })}
              {field('description', 'Work description', { as: 'textarea', rows: 4, maxLength: 1000, placeholder: 'What needs doing? e.g. Bathroom tap leaking, need it fixed this week. 2nd floor, lift available.' })}
            </div>
            <div className="enq__act">
              <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Sending…' : submitText}</span><Icon name="arrow" />
              </button>
              <a className="btn btn--ghost" href={wa} target="_blank" rel="noopener"><Icon name="wa" />Send on WhatsApp instead</a>
            </div>
            <p className="enq__note">We use your number only to reply to this enquiry.</p>
            {failed && <p className="enq__fail" role="alert">The enquiry couldn't be sent just now. Please send it on WhatsApp; your details are already filled in.</p>}
          </form>

          {status === 'done' && (
            <div className="enq__done" tabIndex={-1} ref={doneRef}>
              <span className="enq__mark" aria-hidden="true"><Icon name="check" /></span>
              <h3>{delivered ? `Thanks, ${firstName}. We've received your enquiry` : `Thanks, ${firstName}. Your enquiry is ready to send`}</h3>
              <p>
                {delivered
                  ? `The 10 HANDS team will call you on ${values.phone.trim()} about your ${values.service.toLowerCase()} request. For a faster reply, continue on WhatsApp.`
                  : 'Send it to the 10 HANDS team on WhatsApp to finish. Every detail below is already in the message, and the team replies there.'}
              </p>
              <dl className="summary">
                {[['Service', values.service], ['Name', values.name], ['Phone', values.phone], ['Location', values.location], ['Work', values.description]].map(([k, val]) => (
                  <div key={k}><dt>{k}</dt><dd>{val.trim()}</dd></div>
                ))}
              </dl>
              <div className="enq__act">
                <a className="btn btn--primary" href={wa} target="_blank" rel="noopener"><Icon name="wa" />Continue on WhatsApp</a>
                <button className="btn btn--ghost" type="button" onClick={() => setStatus('editing')}>Edit enquiry</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
