import { useEffect, useState } from 'react';

import api from '../services/api';

const initialForm = {
    amount: '',
    name: '',
    reminderDaysBefore: 3,
    startDate: '',
};

const CreateSubscriptionModal = ({ isOpen, onClose, onCreated }) => {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setForm(initialForm);
            setError('');
            setSubmitting(false);
        }
    }, [isOpen]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            const payload = {
                ...form,
                amount: Number(form.amount),
                reminderDaysBefore: Number(form.reminderDaysBefore),
            };
            const { data } = await api.post('/subscriptions', payload);
            onCreated(data.subscription);
            onClose();
        } catch (submitError) {
            setError(submitError.response?.data?.message || 'Failed to create subscription');
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 px-4 py-8">
            <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

            <div className="glass-panel animate-modal-in relative z-10 w-full max-w-lg rounded-[2rem] border border-white/70 p-6 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold text-ink">Create Subscription</h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Add a recurring bill and keep the reminder window visible.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-500 transition hover:bg-slate-200"
                    >
                        Close
                    </button>
                </div>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-700">Subscription Name</span>
                        <input
                            required
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                            placeholder="Netflix"
                        />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700">Start Date</span>
                            <input
                                required
                                type="date"
                                name="startDate"
                                value={form.startDate}
                                onChange={handleChange}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700">Amount</span>
                            <input
                                required
                                type="number"
                                min="0"
                                step="0.01"
                                name="amount"
                                value={form.amount}
                                onChange={handleChange}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                                placeholder="12.99"
                            />
                        </label>
                    </div>

                    <label className="block">
                        <span className="mb-2 block text-sm font-medium text-slate-700">
                            Reminder Days Before Expiry
                        </span>
                        <input
                            required
                            type="number"
                            min="0"
                            name="reminderDaysBefore"
                            value={form.reminderDaysBefore}
                            onChange={handleChange}
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                        />
                    </label>

                    {error ? (
                        <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div>
                    ) : null}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {submitting ? 'Creating...' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateSubscriptionModal;
