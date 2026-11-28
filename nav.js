// Menu bar: hover opens a submenu (CSS). This adds tap/click, Escape and outside-click.
const items = document.querySelectorAll('.has-menu');
const closeAll = except => items.forEach(li =>
{
	if (li === except) return;
	li.classList.remove('open');
	li.querySelector('button').setAttribute('aria-expanded', 'false');
});
items.forEach(li =>
{
	const button = li.querySelector('button');
	li.addEventListener('mouseleave', () => li.classList.remove('shut'));
	li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) li.classList.remove('shut'); });
	button.addEventListener('click', () =>
	{
		li.classList.remove('shut');
		const open = !li.classList.contains('open');
		closeAll(li);
		li.classList.toggle('open', open);
		button.setAttribute('aria-expanded', String(open));
	});
});
document.addEventListener('click', e => { if (!e.target.closest('.has-menu')) closeAll(); });
document.addEventListener('keydown', e =>
{
	if (e.key !== 'Escape') return;
	const li = document.activeElement && document.activeElement.closest('.has-menu');
	closeAll();
	if (li) { li.classList.add('shut'); li.querySelector('button').focus(); }
});
