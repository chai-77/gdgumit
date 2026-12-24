import loadData from '../data';

const site = loadData('site', { joinUrl: '#' });

export default function Join() {
  return (
    <section className="join grid-surface" id="join">
      <i className="jf jf1" aria-hidden="true"></i>
      <i className="jf jf2" aria-hidden="true"></i>
      <i className="jf jf3" aria-hidden="true"></i>
      <h2 className="display">Come build with us.</h2>
      <a className="btn btn-light" href={site.joinUrl} data-join>Join GDG UMIT</a>
    </section>
  );
}
