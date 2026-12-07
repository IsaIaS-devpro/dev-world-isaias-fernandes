// This simulator runs locally. All temperature values are synthetic.
export function createSensor() {
  let hot = false;
  let tick = 0;
  let temperature = 61;
  let alarm = false;
  const history = [];
  return {
    setOverheat(value) { hot = value; },
    sample(now = new Date()) {
      const target = (hot ? 97 : 61) + Math.sin(++tick * .8) * 1.4;
      temperature += (target - temperature) * .55;
      const nextAlarm = alarm ? temperature >= 75 : temperature >= 80;
      if (nextAlarm !== alarm) {
        history.unshift({ at: now, alarm: nextAlarm, temperature });
        history.length = Math.min(history.length, 12);
      }
      alarm = nextAlarm;
      return { temperature, alarm, hot, history };
    }
  };
}

