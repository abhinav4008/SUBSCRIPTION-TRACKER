const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
});

const SubscriptionCard = ({ subscription, onDelete }) => {
    const formattedDate = new Date(subscription.startDate).toLocaleDateString();

    return (
        <article className="glass-panel rounded-3xl border border-white/60 p-5 shadow-soft transition hover:-translate-y-1">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-lg font-semibold text-ink">{subscription.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">Started on {formattedDate}</p>
                </div>
                <button
                    type="button"
                    onClick={() => onDelete(subscription._id)}
                    className="rounded-full bg-rose-50 px-3 py-1 text-sm font-medium text-rose-600 transition hover:bg-rose-100"
                >
                    Delete
                </button>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 px-4 py-3">
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Amount</div>
                    <div className="mt-1 text-base font-semibold text-ink">
                        {currencyFormatter.format(subscription.amount)}
                    </div>
                </div>

                <div className="rounded-2xl bg-slate-50 px-4 py-3">
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Reminder</div>
                    <div className="mt-1 text-base font-semibold text-ink">
                        {subscription.reminderDaysBefore} days before expiry
                    </div>
                </div>
            </div>
        </article>
    );
};

export default SubscriptionCard;
