import "./Events.css";

function Events() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Event Added Successfully");
  };

  return (
    <section className="event-section">

      <div className="event-box">

        <h2>Add College Event</h2>

        <form onSubmit={handleSubmit}>

          {/* Event Name */}
          <div className="inputbox">
            <input type="text" name="event_name" required />
            <label>Event Name</label>
          </div>

          {/* Event Type */}
          <div className="inputbox">
            <select name="event_type" required defaultValue="">
              <option value="" disabled></option>
              <option>Cultural Event</option>
              <option>Technical Event</option>
              <option>Sports Event</option>
              <option>Seminar</option>
              <option>Workshop</option>
              <option>Fest</option>
            </select>
            <label>Event Type</label>
          </div>

          {/* Event Date */}
          <div className="inputbox">
            <input type="date" name="event_date" required />
            <label>Event Date</label>
          </div>

          {/* Event Time */}
          <div className="inputbox">
            <input type="time" name="event_time" required />
            <label>Event Time</label>
          </div>

          {/* Venue */}
          <div className="inputbox">
            <input type="text" name="venue" required />
            <label>Event Venue</label>
          </div>

          {/* Organizer */}
          <div className="inputbox">
            <input type="text" name="organizer" required />
            <label>Organizer Name</label>
          </div>

          {/* Chief Guest */}
          <div className="inputbox">
            <input type="text" name="chief_guest" />
            <label>Chief Guest</label>
          </div>

          {/* Registration Date */}
          <div className="inputbox">
            <input type="date" name="last_date" />
            <label>Last Registration Date</label>
          </div>

          {/* Participants */}
          <div className="inputbox">
            <input type="number" name="participants" required />
            <label>Maximum Participants</label>
          </div>

          {/* Event Poster */}
          <div className="inputbox">
            <input type="file" name="poster" required />
          </div>

          {/* Description */}
          <div className="textarea-box">
            <textarea name="event_desc" rows="5" required></textarea>
            <label>Event Description</label>
          </div>

          {/* Rules */}
          <div className="textarea-box">
            <textarea name="rules" rows="4"></textarea>
            <label>Event Rules</label>
          </div>

          <button type="submit">
            Add Event
          </button>

        </form>

      </div>

    </section>
  );
}

export default Events;