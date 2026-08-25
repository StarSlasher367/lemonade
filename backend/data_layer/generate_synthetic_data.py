import csv
import random
import uuid
import json
import os
from datetime import datetime, timedelta

# Set seed for reproducibility
random.seed(42)

# Configuration
NUM_VICTIMS = 500
WEEKS_OF_DATA = 26  # roughly 6 months
OUTPUT_FILE = "synthetic_victim_data.csv"

# Choices
CHANNELS = ["SMS", "WhatsApp", "Voice", "App"]
STAGES = ["Investigation", "Pre-Trial", "Trial", "Post-Trial"]
REHAB_STATUSES = ["None", "Started", "Completed"]

def generate_text_response(distress_level):
    if distress_level < 25:
        return random.choice([
            "I feel safe today.",
            "Things are okay, no issues.",
            "I went to work as usual.",
            "Nothing to report."
        ])
    elif distress_level < 50:
        return random.choice([
            "I am feeling a bit anxious about the upcoming date.",
            "I couldn't sleep well yesterday.",
            "Just checking in, feeling a bit down.",
            "I'm worried but managing."
        ])
    elif distress_level < 75:
        return random.choice([
            "I saw someone following me today.",
            "I am very scared of what might happen.",
            "I am having panic attacks.",
            "I don't know what to do, I'm losing hope."
        ])
    else:
        return random.choice([
            "They threatened me again today.",
            "I need help urgently, I am terrified.",
            "I can't take this anymore.",
            "They came to my house. Please help."
        ])

def generate_emotions(distress_level):
    if distress_level < 25:
        return {"fear": round(random.uniform(0.0, 0.2), 2), "sadness": round(random.uniform(0.0, 0.2), 2), "anger": round(random.uniform(0.0, 0.1), 2), "anxiety": round(random.uniform(0.0, 0.2), 2), "hopelessness": 0.0}
    elif distress_level < 50:
        return {"fear": round(random.uniform(0.2, 0.5), 2), "sadness": round(random.uniform(0.2, 0.5), 2), "anger": round(random.uniform(0.1, 0.4), 2), "anxiety": round(random.uniform(0.3, 0.6), 2), "hopelessness": round(random.uniform(0.1, 0.3), 2)}
    elif distress_level < 75:
        return {"fear": round(random.uniform(0.5, 0.8), 2), "sadness": round(random.uniform(0.4, 0.7), 2), "anger": round(random.uniform(0.3, 0.6), 2), "anxiety": round(random.uniform(0.5, 0.8), 2), "hopelessness": round(random.uniform(0.3, 0.6), 2)}
    else:
        return {"fear": round(random.uniform(0.7, 1.0), 2), "sadness": round(random.uniform(0.6, 0.9), 2), "anger": round(random.uniform(0.5, 0.8), 2), "anxiety": round(random.uniform(0.7, 1.0), 2), "hopelessness": round(random.uniform(0.6, 0.9), 2)}

def main():
    records = []
    
    print(f"Generating synthetic data for {NUM_VICTIMS} victims...")
    
    start_date = datetime(2026, 1, 1)
    
    for _ in range(NUM_VICTIMS):
        victim_id = str(uuid.uuid4())
        
        # Victim base characteristics
        base_distress = random.randint(10, 50)
        distress_trend_direction = random.choices([-1, 0, 1], weights=[0.2, 0.5, 0.3])[0]
        
        stage = random.choice(STAGES)
        rehab_status = random.choice(REHAB_STATUSES)
        
        missed_check_ins = 0
        current_date = start_date + timedelta(days=random.randint(0, 30))
        
        previous_distress = base_distress
        
        # Decide how many interactions this victim will have (approx 6 months)
        num_interactions = random.randint(10, 26)
        
        for i in range(num_interactions):
            # Advance time by approx 1-2 weeks
            current_date += timedelta(days=random.randint(7, 14))
            
            # Determine current distress
            distress_change = int(random.normalvariate(distress_trend_direction * 2, 5))
            current_distress = max(0, min(100, previous_distress + distress_change))
            
            # Factors that might cause spikes
            reported_threat = 0
            if current_distress > 60 and random.random() < 0.3:
                reported_threat = random.randint(1, 3)
                current_distress = min(100, current_distress + 15)
                
            investigation_delay = random.choice([True, False]) if stage == "Investigation" else False
            if investigation_delay:
                current_distress = min(100, current_distress + 5)
                
            financial_difficulty = random.random() < 0.2
            if financial_difficulty:
                current_distress = min(100, current_distress + 10)
                
            # Behavioral changes
            if current_distress > 70 and random.random() < 0.4:
                missed_check_ins += 1
            
            response_delay = round(random.uniform(0.5, 48.0) * (1 + (missed_check_ins * 0.1)), 1)
            response_frequency = max(0.1, round(random.uniform(0.2, 2.0) - (missed_check_ins * 0.05), 2))
            
            sentiment_score = round(random.uniform(-1.0, 1.0), 2)
            # Map sentiment to distress: high distress = negative sentiment
            sentiment_score = - (current_distress / 100.0) + random.uniform(-0.2, 0.2)
            sentiment_score = max(-1.0, min(1.0, sentiment_score))
            
            emotion_feats = generate_emotions(current_distress)
            text_resp = generate_text_response(current_distress)
            
            # Label generation: If distress goes up significantly in the next few weeks (simulated here)
            future_escalation = 1 if (distress_trend_direction == 1 or current_distress > 75) else 0

            records.append({
                "victim_id": victim_id,
                "timestamp": current_date.isoformat(),
                "interaction_channel": random.choice(CHANNELS),
                "case_stage": stage,
                "reported_threat": reported_threat,
                "court_event_frequency": random.randint(0, 3) if stage in ["Trial", "Pre-Trial"] else 0,
                "investigation_delay": int(investigation_delay),
                "financial_difficulty": int(financial_difficulty),
                "rehabilitation_status": rehab_status,
                "missed_check_ins": missed_check_ins,
                "response_frequency": response_frequency,
                "response_delay": response_delay,
                "text_response": text_resp,
                "sentiment_score": sentiment_score,
                "emotion_features": json.dumps(emotion_feats),
                "previous_distress_score": previous_distress,
                "current_distress_score": current_distress,
                "future_escalation_label": future_escalation
            })
            
            previous_distress = current_distress

    # Sort records by timestamp
    records.sort(key=lambda x: x["timestamp"])
    
    # Save to CSV
    output_path = os.path.join(os.path.dirname(__file__), OUTPUT_FILE)
    
    if records:
        fieldnames = records[0].keys()
        with open(output_path, mode='w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            for row in records:
                writer.writerow(row)
                
    print(f"Successfully generated {len(records)} records across {NUM_VICTIMS} victims.")
    print(f"Dataset saved to {output_path}")

if __name__ == "__main__":
    main()
