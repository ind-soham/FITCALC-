# Fitness Application Prototype Module
# Takes user measurements and calculates BMI, daily calories, and Boolean health flags


def check_inputs(weight, height_cm, age, activity):
    """Checks if all inputs are valid numbers in the allowed range."""
    if weight > 0 and height_cm > 0 and age > 0 and activity >= 1.2 and activity <= 1.9:
        return True
    else:
        return False


def calculate_fitness(weight, height_cm, age, activity):
    """Converts height to metres, calculates BMI, calories, and Boolean flags."""
    # Task 1: Convert height from cm to metres
    height_m = height_cm / 100

    # Calculate BMI and daily calories
    bmi = weight / (height_m * height_m)
    basal_rate = (10 * weight) + (6.25 * height_cm) - (5 * age) + 5
    daily_calories = basal_rate * activity

    # Boolean health flags using comparison and logical operators only
    is_underweight = bmi < 18.5
    is_normal = (bmi >= 18.5) and (bmi < 25)
    needs_attention = is_underweight or (bmi >= 30)

    # Round numeric values to 1 decimal place
    bmi = round(bmi, 1)
    daily_calories = round(daily_calories, 1)

    return bmi, daily_calories, is_underweight, is_normal, needs_attention


def run_fitness_check(weight, height_cm, age, activity):
    """Validates inputs and prints the final fitness report."""
    print("Inputs -> Weight:", weight, "kg, Height:", height_cm, "cm, Age:", age, "yrs, Activity:", activity)

    if check_inputs(weight, height_cm, age, activity) == True:
        bmi, calories, is_underweight, is_normal, needs_attention = calculate_fitness(weight, height_cm, age, activity)

        # Task 2: Display rounded BMI, calories, and Boolean flags
        print("BMI:", bmi)
        print("Daily Calories:", calories)
        print("is_underweight:", is_underweight)
        print("is_normal:", is_normal)
        print("needs_attention:", needs_attention)
        print()
    else:
        print("Invalid inputs! Weight, height, and age must be > 0 and activity must be between 1.2 and 1.9.")
        print()


# Taking input from the user
weight = float(input("Enter weight in kg: "))
height_cm = float(input("Enter height in cm: "))
age = int(input("Enter age in years: "))
activity = float(input("Enter activity factor (1.2 to 1.9): "))

run_fitness_check(weight, height_cm, age, activity)
