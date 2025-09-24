function getPhaseForDate(date, lastPeriodStart, avgCycleLength = 28) {
const diff = Math.floor((date - lastPeriodStart) / (1000 * 60 * 60 * 24));
const dayInCycle = (diff % avgCycleLength) + 1;


if (dayInCycle <= 5) return 'menstrual';
if (dayInCycle <= 13) return 'follicular';
if (dayInCycle <= 16) return 'ovulatory';
return 'luteal';
}


module.exports = { getPhaseForDate };