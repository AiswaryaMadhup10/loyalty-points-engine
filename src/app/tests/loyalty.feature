Feature: Loyalty points calculation with multiplier days
	As a loyal customer
	I want my purchases to be converted into points
	So that I can earn bonus points on special multiplier days

	Background:
		Given the base points rate is 1 point per dollar
		And the multiplier value is 3
		And Tuesday is a multiplier day

	Scenario: Calculate points for transactions on normal and multiplier days
		Given a customer has a transaction of $50 on Thursday
		And the customer has a transaction of $20 on Tuesday
		When the system calculates loyalty points
		Then the Thursday transaction should earn 50 points
		And the Tuesday transaction should earn 60 points
		And the customer should have 110 total points

	Scenario: Date is checked before applying multiplier
		Given a customer has a transaction of $20 on Thursday
		When the system calculates loyalty points
		Then the transaction should earn 20 points
		And no multiplier should be applied
