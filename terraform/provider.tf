terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = ">= 3.0"
    }
  }
  required_version = ">= 1.0.0"
}

provider "azurerm" {
  features {}

  # explicit subscription to avoid "could not determine subscription" errors
  subscription_id = "55afe403-e5a7-4e7b-bf52-e2b7232c14cb"
}
